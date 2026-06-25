import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../context/AppContext';
import { TimerMode } from '../types';

const durations: Record<TimerMode, number> = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60
};

const modeLabels: Record<TimerMode, string> = {
  focus: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break'
};

export const Pomodoro = () => {
  const { state, addPomodoroSession } = useApp();
  const [mode, setMode] = useState<TimerMode>('focus');
  const [seconds, setSeconds] = useState(durations.focus);
  const [running, setRunning] = useState(false);
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? '');
  const today = new Date().toISOString().slice(0, 10);

  const todaySessions = useMemo(() => state.pomodoroSessions.filter((session) => session.completedAt.slice(0, 10) === today), [state.pomodoroSessions, today]);
  const focusSessions = todaySessions.filter((session) => session.mode === 'focus').length;

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false);
          addPomodoroSession({ mode, subjectId: subjectId || undefined, durationMinutes: Math.round(durations[mode] / 60) });
          return durations[mode];
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running, mode, subjectId, addPomodoroSession]);

  const switchMode = (nextMode: TimerMode) => {
    setMode(nextMode);
    setSeconds(durations[nextMode]);
    setRunning(false);
  };

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  const progress = 100 - (seconds / durations[mode]) * 100;

  return (
    <div className="page-shell">
      <PageHeader title="Pomodoro Focus Mode" description="Use focused study sessions and track your daily discipline automatically." />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
        <Card className="text-center">
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {(['focus', 'shortBreak', 'longBreak'] as TimerMode[]).map((item) => (
              <Button key={item} variant={mode === item ? 'primary' : 'secondary'} onClick={() => switchMode(item)}>{modeLabels[item]}</Button>
            ))}
          </div>

          <div className="mx-auto flex h-72 w-72 items-center justify-center rounded-full border-[16px] border-slate-100 dark:border-slate-800" style={{ background: `conic-gradient(#4f46e5 ${progress}%, transparent 0)` }}>
            <div className="flex h-56 w-56 flex-col items-center justify-center rounded-full bg-white shadow-soft dark:bg-slate-900">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-500">{modeLabels[mode]}</p>
              <h2 className="mt-2 text-6xl font-black text-slate-950 dark:text-white">{minutes}:{secs}</h2>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={() => setRunning((current) => !current)}>{running ? <Pause size={18} /> : <Play size={18} />} {running ? 'Pause' : 'Start'}</Button>
            <Button variant="secondary" onClick={() => { setRunning(false); setSeconds(durations[mode]); }}><RotateCcw size={18} /> Reset</Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Session Settings</h2>
          <div className="mt-5">
            <label className="label">Subject for this session</label>
            <select className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
              <option value="">No subject</option>
              {state.subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </select>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-3xl bg-indigo-50 p-5 dark:bg-indigo-950/40">
              <p className="text-sm text-indigo-600 dark:text-indigo-300">Today’s focus sessions</p>
              <h3 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">{focusSessions}</h3>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-800/60">
              <p className="text-sm text-slate-500">Completed minutes today</p>
              <h3 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">{todaySessions.reduce((sum, session) => sum + session.durationMinutes, 0)}</h3>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
