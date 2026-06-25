export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Priority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Pending' | 'Completed';
export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export interface User {
  id: string;
  name: string;
  dailyStudyGoal: number;
}

export interface Subject {
  id: string;
  name: string;
  difficulty: Difficulty;
  examDate: string;
  weeklyGoalHours: number;
  progress: number;
  color: string;
  createdAt: string;
}

export interface StudyTask {
  id: string;
  title: string;
  subjectId: string;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  subjectId: string;
  content: string;
  tags: string[];
  summary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudyPlanItem {
  id: string;
  day: string;
  subjectId: string;
  topics: string[];
  estimatedTime: number;
  studyMethod: string;
  priority: Priority;
}

export interface StudyPlan {
  id: string;
  title: string;
  subjectId: string;
  createdAt: string;
  items: StudyPlanItem[];
}

export interface PomodoroSession {
  id: string;
  subjectId?: string;
  completedAt: string;
  durationMinutes: number;
  mode: TimerMode;
}

export interface Settings {
  theme: 'light' | 'dark';
  preferredDailyGoal: number;
}

export interface AppState {
  user: User;
  settings: Settings;
  subjects: Subject[];
  tasks: StudyTask[];
  notes: Note[];
  studyPlans: StudyPlan[];
  pomodoroSessions: PomodoroSession[];
}
