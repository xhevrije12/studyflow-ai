import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';

type DraftQuestion = {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  points: number;
};

const emptyQuestion = (): DraftQuestion => ({
  id: crypto.randomUUID(),
  questionText: '',
  options: ['', '', '', ''],
  correctAnswer: '',
  points: 1
});

export const CreateQuiz = () => {
  const [questions, setQuestions] = useState<DraftQuestion[]>([emptyQuestion()]);

  const addQuestion = () => setQuestions((current) => [...current, emptyQuestion()]);
  const removeQuestion = (id: string) => setQuestions((current) => current.filter((question) => question.id !== id));

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Create Quiz"
        description="Create a quiz manually first. Later this page can use AI to generate questions from PDF, text or lesson notes."
        action={<Button onClick={addQuestion}><Plus size={18} /> Add question</Button>}
      />

      <Card className="mb-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Quiz title</span>
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Present Perfect Quiz" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Subject</span>
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="English" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Time limit in minutes</span>
            <input type="number" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="20" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Deadline</span>
            <input type="datetime-local" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" />
          </label>
        </div>
      </Card>

      <div className="space-y-5">
        {questions.map((question, index) => (
          <Card key={question.id}>
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="font-black text-slate-950 dark:text-white">Question {index + 1}</h3>
              {questions.length > 1 && (
                <Button variant="ghost" onClick={() => removeQuestion(question.id)}>
                  <Trash2 size={17} /> Remove
                </Button>
              )}
            </div>

            <div className="space-y-4">
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Write the question..." />
              <div className="grid gap-3 md:grid-cols-2">
                {question.options.map((_, optionIndex) => (
                  <input key={optionIndex} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder={`Option ${optionIndex + 1}`} />
                ))}
              </div>
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950" placeholder="Correct answer" />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary">Save draft</Button>
        <Button>Publish quiz</Button>
      </div>
    </div>
  );
};
