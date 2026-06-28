import { NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ClipboardList,
  FileAudio,
  GraduationCap,
  Home,
  LayoutDashboard,
  NotebookPen,
  PlusCircle,
  Settings,
  Timer,
} from 'lucide-react';

const studentLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/subjects', label: 'Subjects', icon: BookOpen },
  { to: '/planner', label: 'Study Planner', icon: CalendarDays },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/notes', label: 'Notes', icon: NotebookPen },
  { to: '/pomodoro', label: 'Pomodoro', icon: Timer },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const teacherLinks = [
  { to: '/teacher', label: 'Teacher Dashboard', icon: GraduationCap },
  { to: '/teacher/create-quiz', label: 'Create Quiz', icon: PlusCircle },
  { to: '/teacher/quiz-results', label: 'Quiz Results', icon: ClipboardList },
  { to: '/teacher/create-dictation', label: 'Create Dictation', icon: FileAudio },
  { to: '/teacher/dictation-results', label: 'Dictation Results', icon: BarChart3 },
];

export function Sidebar() {
  const location = useLocation();

  const isTeacherPage = location.pathname.startsWith('/teacher');
  const links = isTeacherPage ? teacherLinks : studentLinks;

  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-white px-5 py-6 lg:block dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-8">
        <h1 className="text-xl font-black text-slate-900 dark:text-white">
          StudyFlow AI
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isTeacherPage ? 'Professor Panel' : 'Student Panel'}
        </p>
      </div>

      <nav className="space-y-2">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/teacher' || item.to === '/dashboard' || item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}