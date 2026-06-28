import { Quiz } from '../types/quiz';
import { QuizSubmission } from '../types/submission';

export const createQuiz = async (quiz: Omit<Quiz, 'id' | 'createdAt'>) => {
  // TODO: Save quiz to Firestore.
  console.log('Create quiz placeholder:', quiz);
};

export const getQuizByShareCode = async (shareCode: string) => {
  // TODO: Read quiz from Firestore by shareCode.
  console.log('Get quiz placeholder:', shareCode);
  return null as Quiz | null;
};

export const submitQuiz = async (submission: Omit<QuizSubmission, 'id' | 'submittedAt'>) => {
  // TODO: Save quiz submission to Firestore.
  console.log('Submit quiz placeholder:', submission);
};
