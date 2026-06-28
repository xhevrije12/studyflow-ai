import { useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const PublicQuizPage = () => {
  const { shareCode } = useParams();

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">StudyFlow AI</p>
          <h1 className="mt-2 text-3xl font-black">Student Quiz</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Shared quiz code: {shareCode}</p>
        </div>

        <Card>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="First name" />
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900" placeholder="Last name" />
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
            This public page will load quiz questions from Firestore using the share code. Deadline and tab switch tracking will be checked here.
          </p>
          <div className="mt-6 flex justify-end">
            <Button>Start quiz</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
