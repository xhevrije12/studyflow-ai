import { useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const PublicDictationPage = () => {
  const { shareCode } = useParams();

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">StudyFlow AI</p>
          <h1 className="mt-2 text-3xl font-black">Student Dictation</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Shared dictation code: {shareCode}</p>
        </div>

        <Card>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="First name" />
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="Last name" />
          </div>
          <textarea className="mt-5 min-h-48 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="Write what you hear from the dictation audio..." />
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
            This page will later play the dictation audio, track the time limit and submit the written text for AI checking.
          </p>
          <div className="mt-6 flex justify-end">
            <Button>Submit dictation</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
