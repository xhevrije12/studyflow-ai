import { FormEvent, useState } from 'react';
import { Brain, Save } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../context/AppContext';
import { Difficulty, StudyPlanItem } from '../types';
import { generateStudyPlan } from '../utils/planner';

export const StudyPlanner = () => {
  const { state, addStudyPlan } = useApp();
  const firstSubject = state.subjects[0];
  const [subjectId, setSubjectId] = useState(firstSubject?.id ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty>(firstSubject?.difficulty ?? 'Medium');
  const [examDate, setExamDate] = useState(firstSubject?.examDate ?? new Date().toISOString().slice(0, 10));
  const [availableHours, setAvailableHours] = useState(2);
  const [weakTopics, setWeakTopics] = useState('');
  const [preferredDays, setPreferredDays] = useState('Monday, Tuesday, Wednesday, Thursday, Friday');
  const [plan, setPlan] = useState<StudyPlanItem[]>([]);

  const selectedSubject = state.subjects.find((subject) => subject.id === subjectId);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedSubject) return;
    const generated = generateStudyPlan({
      subject: selectedSubject,
      difficulty,
      examDate,
      availableHours,
      weakTopics: weakTopics.split(',').map((item) => item.trim()).filter(Boolean),
      preferredDays: preferredDays.split(',').map((item) => item.trim()).filter(Boolean)
    });
    setPlan(generated);
  };

  const savePlan = () => {
    if (!selectedSubject || !plan.length) return;
    addStudyPlan({
      title: `${selectedSubject.name} weekly plan`,
      subjectId: selectedSubject.id,
      items: plan
    });
  };

  return (
    <div className="page-shell">
      <PageHeader title="AI Study Planner" description="Simulate an intelligent planner that adapts to exam date, difficulty, weak topics and daily time." />

      {state.subjects.length === 0 ? (
        <EmptyState title="Add a subject first" description="The planner needs at least one subject to generate a study plan." />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="label">Subject</label>
                <select className="input" value={subjectId} onChange={(e) => {
                  const next = state.subjects.find((subject) => subject.id === e.target.value);
                  setSubjectId(e.target.value);
                  if (next) {
                    setDifficulty(next.difficulty);
                    setExamDate(next.examDate);
                  }
                }}>
                  {state.subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Difficulty</label>
                  <select className="input" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
                <div>
                  <label className="label">Exam date</label>
                  <input type="date" className="input" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="label">Available hours per day</label>
                <input type="number" min="0.5" step="0.5" className="input" value={availableHours} onChange={(e) => setAvailableHours(Number(e.target.value))} />
              </div>
              <div>
                <label className="label">Weak topics</label>
                <input className="input" value={weakTopics} onChange={(e) => setWeakTopics(e.target.value)} placeholder="e.g. recursion, SQL joins, subnetting" />
              </div>
              <div>
                <label className="label">Preferred study days</label>
                <input className="input" value={preferredDays} onChange={(e) => setPreferredDays(e.target.value)} placeholder="Monday, Wednesday, Friday" />
              </div>
              <Button type="submit" className="w-full"><Brain size={18} /> Generate Plan</Button>
            </form>
          </Card>

          <Card>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black text-slate-950 dark:text-white">Generated Weekly Plan</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Priority and hours are calculated with local AI-like logic.</p>
              </div>
              <Button variant="secondary" onClick={savePlan} disabled={!plan.length}><Save size={18} /> Save</Button>
            </div>

            {plan.length === 0 ? (
              <EmptyState title="No plan generated" description="Fill the form and click Generate Plan to create your first smart study schedule." />
            ) : (
              <div className="space-y-3">
                {plan.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">{item.day}</p>
                        <h3 className="font-black text-slate-950 dark:text-white">{selectedSubject?.name}</h3>
                      </div>
                      <span className={`badge ${item.priority === 'High' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' : item.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'}`}>{item.priority}</span>
                    </div>
                    <div className="mt-3 grid gap-3 md:grid-cols-3">
                      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
                        <p className="font-semibold text-slate-500">Topics</p>
                        <p className="mt-1 text-slate-800 dark:text-slate-100">{item.topics.join(', ')}</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
                        <p className="font-semibold text-slate-500">Time</p>
                        <p className="mt-1 text-slate-800 dark:text-slate-100">{item.estimatedTime} hours</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
                        <p className="font-semibold text-slate-500">Method</p>
                        <p className="mt-1 text-slate-800 dark:text-slate-100">{item.studyMethod}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
