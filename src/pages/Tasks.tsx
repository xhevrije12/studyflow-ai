import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../context/AppContext';
import { Priority } from '../types';
import { formatDate } from '../utils/dates';
import { getSubjectName } from '../utils/analytics';

type Filter = 'All' | 'Pending' | 'Completed' | 'High Priority';

export const Tasks = () => {
  const { state, addTask, deleteTask, toggleTask } = useApp();
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? '');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState<Filter>('All');

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      if (filter === 'Pending') return task.status === 'Pending';
      if (filter === 'Completed') return task.status === 'Completed';
      if (filter === 'High Priority') return task.priority === 'High';
      return true;
    });
  }, [state.tasks, filter]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !subjectId) return;
    addTask({ title, subjectId, priority, dueDate });
    setTitle('');
  };

  return (
    <div className="page-shell">
      <PageHeader title="Tasks" description="Track study tasks by subject, due date, priority and completion status." />

      <Card className="mb-6">
        <form onSubmit={submit} className="grid gap-4 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label className="label">Task title</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Solve 20 subnetting exercises" />
          </div>
          <div>
            <label className="label">Subject</label>
            <select className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
              <option value="">Select subject</option>
              {state.subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Priority</label>
            <select className="input" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div>
            <label className="label">Due date</label>
            <input type="date" className="input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button type="submit" className="w-full"><Plus size={18} /> Add Task</Button>
          </div>
        </form>
      </Card>

      <div className="mb-5 flex flex-wrap gap-2">
        {(['All', 'Pending', 'Completed', 'High Priority'] as Filter[]).map((item) => (
          <Button key={item} variant={filter === item ? 'primary' : 'secondary'} onClick={() => setFilter(item)}>{item}</Button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState title="No tasks found" description="Add a new task or change the selected filter." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredTasks.map((task) => (
            <Card key={task.id}>
              <div className="flex items-start justify-between gap-4">
                <button onClick={() => toggleTask(task.id)} className="mt-1 text-indigo-600">
                  {task.status === 'Completed' ? <CheckCircle2 /> : <Circle />}
                </button>
                <div className="min-w-0 flex-1">
                  <h3 className={`text-lg font-black ${task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-950 dark:text-white'}`}>{task.title}</h3>
                  <p className="text-sm text-slate-500">{getSubjectName(state.subjects, task.subjectId)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className={`badge ${task.priority === 'High' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' : task.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'}`}>{task.priority}</span>
                    <span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">Due {formatDate(task.dueDate)}</span>
                    <span className="badge bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{task.status}</span>
                  </div>
                </div>
                <button onClick={() => deleteTask(task.id)} className="rounded-xl p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30"><Trash2 size={18} /></button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
