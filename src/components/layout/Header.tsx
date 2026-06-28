import { Menu, Moon, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const { state, updateSettings } = useApp();
  const location = useLocation();

  const isDark = state.settings.theme === 'dark';
  const isTeacherPage = location.pathname.startsWith('/teacher');

  const displayName = isTeacherPage ? 'Professor' : state.user.name;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            className="rounded-2xl p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            onClick={onMenuClick}
          >
            <Menu />
          </button>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Welcome back,
            </p>

            <p className="font-bold text-slate-900 dark:text-white">
              {displayName}
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={() => updateSettings({ theme: isDark ? 'light' : 'dark' })}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}

          <span className="hidden sm:inline">
            {isDark ? 'Light' : 'Dark'} Mode
          </span>
        </Button>
      </div>
    </header>
  );
}