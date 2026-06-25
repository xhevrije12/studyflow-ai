import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3, BookOpen, CalendarClock, CheckCircle2, Clock3, Flame, ListTodo } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatCard } from '../components/ui/StatCard';
import { useApp } from '../context/AppContext';
import { formatDate } from '../utils/dates';
import { getSubjectName, getWeeklyStudyData } from '../utils/analytics';

export const Dashboard = () => {
  const { state } = useApp();
  const pendingTasks = state.tasks.filter((task) => task.status === 'Pending');
  const completedTasks = state.tasks.filter((task) => task.status === 'Completed');
  const upcomingExams = state.subjects.filter((subject) => new Date(subject.examDate) >= new Date()).length;
  const weeklyHours = getWeeklyStudyData(state);
  const recommendedSubject = [...state.subjects].sort((a, b) => a.progress - b.progress)[0];
  const recentNotes = state.notes.slice(0, 3);

  return (
    <div className="page-shell">
      <PageHeader
        title="Dashboard"
        description="Your study command center with tasks, progress, exams and smart recommendations."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard title="Subjects" value={state.subjects.length} icon={BookOpen} />
        <StatCard title="Pending Tasks" value={pendingTasks.length} icon={ListTodo} />
        <StatCard title="Completed" value={completedTasks.length} icon={CheckCircle2} />
        <StatCard title="Upcoming Exams" value={upcomingExams} icon={CalendarClock} />
        <StatCard title="Study Streak" value={`${Math.max(1, state.pomodoroSessions.length)} days`} icon={Flame} />
        <StatCard title="Weekly Hours" value={`${weeklyHours.reduce((sum, item) => sum + item.hours, 0).toFixed(1)}h`} icon={Clock3} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-950 dark:text-white">Weekly Study Hours</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">A clear view of your study rhythm.</p>
            </div>
            <BarChart3 className="text-indigo-500" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hours" stroke="currentColor" strokeWidth={3} className="text-indigo-600" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Today’s Recommended Plan</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Generated from your lowest-progress subject.</p>
          {recommendedSubject ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Focus subject</p>
                <h3 className="mt-1 text-lg font-black text-slate-950 dark:text-white">{recommendedSubject.name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Practice weak topics, create quick notes, then complete one Pomodoro focus session.</p>
              </div>
              <ProgressBar value={recommendedSubject.progress} color={recommendedSubject.color} />
              <p className="text-sm text-slate-500">Exam: {formatDate(recommendedSubject.examDate)}</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">Add subjects to get recommendations.</p>
          )}
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Subject Progress</h2>
          <div className="mt-5 space-y-4">
            {state.subjects.map((subject) => (
              <div key={subject.id}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{subject.name}</span>
                  <span className="text-slate-500">{subject.progress}%</span>
                </div>
                <ProgressBar value={subject.progress} color={subject.color} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Recent Notes</h2>
          <div className="mt-4 space-y-3">
            {recentNotes.length ? recentNotes.map((note) => (
              <div key={note.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <p className="font-bold text-slate-900 dark:text-white">{note.title}</p>
                <p className="text-xs text-slate-500">{getSubjectName(state.subjects, note.subjectId)}</p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{note.summary || note.content}</p>
              </div>
            )) : <p className="text-sm text-slate-500">No notes yet.</p>}
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">Motivation</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Small focused sessions create big results.</h2>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="currentColor" className="text-indigo-500" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </div>
  );
};
