import { AppState } from '../types';
import { demoState } from '../data/demoData';

const STORAGE_KEY = 'studyflow-ai-state';

export const loadState = (): AppState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return demoState;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.subjects || !parsed.tasks || !parsed.notes) return demoState;
    return parsed;
  } catch {
    return demoState;
  }
};

export const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The UI continues to work even if browser storage is unavailable.
  }
};

export const clearStoredState = () => {
  localStorage.removeItem(STORAGE_KEY);
};
