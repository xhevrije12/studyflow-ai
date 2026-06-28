import { Link } from 'react-router-dom';
import { BarChart3, ClipboardList, FileAudio, PlusCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';

const actions = [
  {
    title: 'Create Quiz',
    description: 'Create a manual quiz or prepare it for AI generation from learning material.',
    to: '/teacher/create-quiz',
    icon: ClipboardList
  },
  {
    title: 'Create Dictation',
    description: 'Prepare an audio or text-based dictation activity for students.',
    to: '/teacher/create-dictation',
    icon: FileAudio
  },
  {
    title: 'Quiz Results',
    description: 'View submitted quizzes, percentages, scores and suspicious activity.',
    to: '/teacher/quiz-results',
    icon: BarChart3
  }
];

export const TeacherDashboard = () => {
  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Teacher Dashboard"
        description="Manage AI-powered quizzes, dictations, shared links and student results from one simple professor side."
      />

      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Published quizzes</p>
          <h3 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">0</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Ready after Supabase connection.</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Dictations</p>
          <h3 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">0</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Audio and AI checking will be added here.</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Average score</p>
          <h3 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">--%</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Results will appear after submissions.</p>
        </Card>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {actions.map(({ title, description, to, icon: Icon }) => (
          <Link key={to} to={to}>
            <Card className="h-full transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:hover:border-indigo-500">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-black text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
            <PlusCircle size={22} />
          </div>
          <div>
            <h3 className="font-black text-slate-950 dark:text-white">Next implementation step</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              First build the manual quiz flow, then connect Supabase, and only after that add AI quiz generation and dictation checking.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
