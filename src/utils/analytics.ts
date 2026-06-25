import { AppState, Subject } from '../types';
import { getWeekdayLabels } from './dates';

export const getSubjectName = (subjects: Subject[], id?: string) => {
  return subjects.find((subject) => subject.id === id)?.name ?? 'No subject';
};

export const getTaskCompletionRate = (state: AppState) => {
  if (!state.tasks.length) return 0;
  return Math.round((state.tasks.filter((task) => task.status === 'Completed').length / state.tasks.length) * 100);
};

export const getWeeklyStudyData = (state: AppState) => {
  const labels = getWeekdayLabels();
  return labels.map((day, index) => ({
    day,
    hours: Number(((index + 1) * 0.45 + state.pomodoroSessions.length * 0.2).toFixed(1))
  }));
};

export const getTaskChartData = (state: AppState) => {
  const completed = state.tasks.filter((task) => task.status === 'Completed').length;
  const pending = state.tasks.filter((task) => task.status === 'Pending').length;
  return [
    { name: 'Completed', value: completed },
    { name: 'Pending', value: pending }
  ];
};

export const getSubjectProgressData = (state: AppState) => {
  return state.subjects.map((subject) => ({
    name: subject.name.length > 16 ? `${subject.name.slice(0, 16)}...` : subject.name,
    progress: subject.progress
  }));
};

export const getPomodoroData = (state: AppState) => {
  const labels = getWeekdayLabels();
  return labels.map((day, index) => ({
    day,
    sessions: Math.max(0, state.pomodoroSessions.length - Math.abs(3 - index))
  }));
};

export const getInsights = (state: AppState) => {
  const lowestSubject = [...state.subjects].sort((a, b) => a.progress - b.progress)[0];
  const completionRate = getTaskCompletionRate(state);
  const mostStudied = state.pomodoroSessions.reduce<Record<string, number>>((acc, session) => {
    if (!session.subjectId) return acc;
    acc[session.subjectId] = (acc[session.subjectId] ?? 0) + 1;
    return acc;
  }, {});
  const mostStudiedSubjectId = Object.entries(mostStudied).sort((a, b) => b[1] - a[1])[0]?.[0];

  return {
    lowestProgressSubject: lowestSubject?.name ?? 'No subject yet',
    completionRate,
    mostStudiedSubject: getSubjectName(state.subjects, mostStudiedSubjectId),
    suggestedFocusSubject: lowestSubject?.name ?? 'Add a subject first'
  };
};
