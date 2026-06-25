import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Brain, CheckCircle2, Clock3, FileText, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const features = [
  { title: 'AI Study Planner', description: 'Generate realistic weekly study plans based on difficulty, exam date and weak topics.', icon: Brain },
  { title: 'Smart Task Tracking', description: 'Organize assignments, deadlines and priorities without losing focus.', icon: CheckCircle2 },
  { title: 'Pomodoro Focus Mode', description: 'Work in focused sessions and track your daily study discipline.', icon: Clock3 },
  { title: 'Progress Analytics', description: 'See subject progress, completion rate and focus suggestions.', icon: BarChart3 },
  { title: 'Notes & Summaries', description: 'Create notes and generate short AI-like summaries for fast revision.', icon: FileText }
];

export const LandingPage = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#4f46e5,transparent_35%),radial-gradient(circle_at_80%_20%,#0891b2,transparent_30%)] opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-black text-indigo-600">SF</div>
            <span className="text-lg font-black">StudyFlow AI</span>
          </div>
          <Link to="/dashboard">
            <Button variant="secondary" className="bg-white/10 text-white hover:bg-white/20">View Dashboard</Button>
          </Link>
        </nav>

        <section className="grid min-h-[80vh] items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-indigo-100 backdrop-blur">
              <Sparkles size={16} /> Smart study management for students
            </div>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Study smarter, not harder.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              StudyFlow AI helps students organize subjects, generate study plans, manage notes, track Pomodoro sessions and understand progress through a clean dashboard.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/dashboard">
                <Button className="w-full sm:w-auto">Get Started <ArrowRight size={18} /></Button>
              </Link>
              <Link to="/analytics">
                <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20 sm:w-auto">View Analytics</Button>
              </Link>
            </div>
          </div>

          <Card className="border-white/10 bg-white/10 p-4 text-white backdrop-blur-xl">
            <div className="rounded-3xl bg-slate-950/70 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Today’s plan</p>
                  <h3 className="text-2xl font-black">Algorithms Sprint</h3>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-bold text-emerald-300">+12% focus</span>
              </div>
              {['Active recall', 'Practice questions', 'Mistake log'].map((item, index) => (
                <div key={item} className="mb-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-bold">{item}</span>
                    <span className="text-sm text-slate-400">{25 + index * 15} min</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-indigo-400" style={{ width: `${55 + index * 15}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-4 pb-16 md:grid-cols-2 lg:grid-cols-5">
          {features.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="border-white/10 bg-white/10 text-white backdrop-blur transition hover:-translate-y-1">
              <Icon className="mb-4 text-indigo-300" />
              <h3 className="font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
};
