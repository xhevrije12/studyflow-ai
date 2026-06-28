import { Mic, UploadCloud } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';

export const CreateDictation = () => {
  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Create Dictation"
        description="Create a dictation activity using uploaded audio, recorded voice or text that can later be converted to speech."
      />

      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Dictation title</span>
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="English Dictation - Unit 4" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Subject</span>
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="English" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Time limit in minutes</span>
            <input type="number" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="5" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Deadline</span>
            <input type="datetime-local" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" />
          </label>
        </div>

        <label className="mt-5 block space-y-2">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Original text</span>
          <textarea className="min-h-40 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Paste the original text that students should write from the dictation audio." />
        </label>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <button className="flex items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-slate-300 p-8 text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300">
            <UploadCloud size={24} /> Upload audio
          </button>
          <button className="flex items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-slate-300 p-8 text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300">
            <Mic size={24} /> Record voice
          </button>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary">Save draft</Button>
          <Button>Publish dictation</Button>
        </div>
      </Card>
    </div>
  );
};
