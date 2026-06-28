import { Dictation } from '../types/dictation';
import { DictationSubmission } from '../types/submission';

export const createDictation = async (dictation: Omit<Dictation, 'id' | 'createdAt'>) => {
  // TODO: Save dictation to Firestore.
  console.log('Create dictation placeholder:', dictation);
};

export const getDictationByShareCode = async (shareCode: string) => {
  // TODO: Read dictation from Firestore by shareCode.
  console.log('Get dictation placeholder:', shareCode);
  return null as Dictation | null;
};

export const submitDictation = async (submission: Omit<DictationSubmission, 'id' | 'submittedAt'>) => {
  // TODO: Save dictation submission to Firestore.
  console.log('Submit dictation placeholder:', submission);
};
