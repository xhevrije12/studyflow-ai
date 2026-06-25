import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { demoState } from '../data/demoData';
import { AppState, Note, PomodoroSession, Settings, StudyPlan, StudyTask, Subject, User } from '../types';
import { clearStoredState, loadState, saveState } from '../utils/storage';

type AppContextValue = {
  state: AppState;
  setUser: (user: User) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  addSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addTask: (task: Omit<StudyTask, 'id' | 'createdAt' | 'status'>) => void;
  updateTask: (id: string, task: Partial<StudyTask>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  addStudyPlan: (plan: Omit<StudyPlan, 'id' | 'createdAt'>) => void;
  addPomodoroSession: (session: Omit<PomodoroSession, 'id' | 'completedAt'>) => void;
  clearAllData: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

const id = (prefix: string) => `${prefix}-${crypto.randomUUID ? crypto.randomUUID() : Date.now()}`;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.settings.theme === 'dark');
  }, [state.settings.theme]);

  const value = useMemo<AppContextValue>(() => ({
    state,
    setUser: (user) => setState((current) => ({ ...current, user })),
    updateSettings: (settings) => setState((current) => ({
      ...current,
      settings: { ...current.settings, ...settings },
      user: settings.preferredDailyGoal ? { ...current.user, dailyStudyGoal: settings.preferredDailyGoal } : current.user
    })),
    addSubject: (subject) => setState((current) => ({
      ...current,
      subjects: [...current.subjects, { ...subject, id: id('sub'), createdAt: new Date().toISOString() }]
    })),
    updateSubject: (subjectId, subject) => setState((current) => ({
      ...current,
      subjects: current.subjects.map((item) => item.id === subjectId ? { ...item, ...subject } : item)
    })),
    deleteSubject: (subjectId) => setState((current) => ({
      ...current,
      subjects: current.subjects.filter((subject) => subject.id !== subjectId),
      tasks: current.tasks.filter((task) => task.subjectId !== subjectId),
      notes: current.notes.filter((note) => note.subjectId !== subjectId),
      studyPlans: current.studyPlans.filter((plan) => plan.subjectId !== subjectId)
    })),
    addTask: (task) => setState((current) => ({
      ...current,
      tasks: [...current.tasks, { ...task, id: id('task'), status: 'Pending', createdAt: new Date().toISOString() }]
    })),
    updateTask: (taskId, task) => setState((current) => ({
      ...current,
      tasks: current.tasks.map((item) => item.id === taskId ? { ...item, ...task } : item)
    })),
    deleteTask: (taskId) => setState((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== taskId)
    })),
    toggleTask: (taskId) => setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) => task.id === taskId ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' } : task)
    })),
    addNote: (note) => setState((current) => ({
      ...current,
      notes: [...current.notes, { ...note, id: id('note'), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }]
    })),
    updateNote: (noteId, note) => setState((current) => ({
      ...current,
      notes: current.notes.map((item) => item.id === noteId ? { ...item, ...note, updatedAt: new Date().toISOString() } : item)
    })),
    deleteNote: (noteId) => setState((current) => ({
      ...current,
      notes: current.notes.filter((note) => note.id !== noteId)
    })),
    addStudyPlan: (plan) => setState((current) => ({
      ...current,
      studyPlans: [{ ...plan, id: id('plan'), createdAt: new Date().toISOString() }, ...current.studyPlans]
    })),
    addPomodoroSession: (session) => setState((current) => ({
      ...current,
      pomodoroSessions: [{ ...session, id: id('pom'), completedAt: new Date().toISOString() }, ...current.pomodoroSessions]
    })),
    clearAllData: () => {
      clearStoredState();
      setState(demoState);
    }
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
};
