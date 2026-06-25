import { FormEvent, useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useApp } from '../context/AppContext';
import { Difficulty, Subject } from '../types';
import { formatDate } from '../utils/dates';

const initialForm = {
  name: '',
  difficulty: 'Medium' as Difficulty,
  examDate: new Date().toISOString().slice(0, 10),
  weeklyGoalHours: 4,
  progress: 10,
  color: '#4f46e5'
};

export const Subjects = () => {
  const { state, addSubject, updateSubject, deleteSubject } = useApp();
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    if (editingId) {
      updateSubject(editingId, form);
      setEditingId(null);
    } else {
      addSubject(form);
    }
    setForm(initialForm);
  };

  const edit = (subject: Subject) => {
    setEditingId(subject.id);
    setForm({
      name: subject.name,
      difficulty: subject.difficulty,
      examDate: subject.examDate,
      weeklyGoalHours: subject.weeklyGoalHours,
      progress: subject.progress,
      color: subject.color
    });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Subjects" description="Create subjects, set exam dates, weekly goals and track progress." />

      <Card className="mb-6">
        <form onSubmit={submit} className="grid gap-4 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label className="label">Subject name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Web Development" />
          </div>
          <div>
            <label className="label">Difficulty</label>
            <select className="input" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value as Difficulty })}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <div>
            <label className="label">Exam date</label>
            <input type="date" className="input" value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} />
          </div>
          <div>
            <label className="label">Weekly goal</label>
            <input type="number" min="1" className="input" value={form.weeklyGoalHours} onChange={(e) => setForm({ ...form, weeklyGoalHours: Number(e.target.value) })} />
          </div>
          <div>
            <label className="label">Color</label>
            <input type="color" className="h-[46px] w-full rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
          </div>
          <div className="lg:col-span-5">
            <label className="label">Progress: {form.progress}%</label>
            <input type="range" min="0" max="100" className="w-full" value={form.progress} onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })} />
          </div>
          <div className="flex items-end">
            <Button className="w-full" type="submit"><Plus size={18} /> {editingId ? 'Update' : 'Add'}</Button>
          </div>
        </form>
      </Card>

      {state.subjects.length === 0 ? (
        <EmptyState title="No subjects yet" description="Add your first subject and StudyFlow AI will start building your dashboard." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {state.subjects.map((subject) => {
            const taskCount = state.tasks.filter((task) => task.subjectId === subject.id).length;
            return (
              <Card key={subject.id} className="transition hover:-translate-y-1">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <span className="badge text-white" style={{ backgroundColor: subject.color }}>{subject.difficulty}</span>
                    <h3 className="mt-3 text-xl font-black text-slate-950 dark:text-white">{subject.name}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => edit(subject)}><Edit3 size={18} /></button>
                    <button className="rounded-xl p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30" onClick={() => deleteSubject(subject.id)}><Trash2 size={18} /></button>
                  </div>
                </div>
                <ProgressBar value={subject.progress} color={subject.color} />
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <p className="text-slate-500">Exam</p>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{formatDate(subject.examDate)}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <p className="text-slate-500">Weekly goal</p>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{subject.weeklyGoalHours}h</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <p className="text-slate-500">Tasks</p>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{taskCount}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
                    <p className="text-slate-500">Progress</p>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{subject.progress}%</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
