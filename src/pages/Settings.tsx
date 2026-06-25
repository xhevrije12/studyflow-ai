import { FormEvent, useState } from 'react';
import { Save, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../context/AppContext';

export const Settings = () => {
  const { state, setUser, updateSettings, clearAllData } = useApp();
  const [name, setName] = useState(state.user.name);
  const [dailyGoal, setDailyGoal] = useState(state.settings.preferredDailyGoal);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setUser({ ...state.user, name, dailyStudyGoal: dailyGoal });
    updateSettings({ preferredDailyGoal: dailyGoal });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Settings" description="Personalize StudyFlow AI, change your daily goal or reset demo data." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Profile</h2>
          <form onSubmit={submit} className="mt-5 space-y-4">
            <div>
              <label className="label">Username</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="label">Preferred daily study goal</label>
              <input type="number" min="1" className="input" value={dailyGoal} onChange={(e) => setDailyGoal(Number(e.target.value))} />
            </div>
            <Button type="submit"><Save size={18} /> Save Settings</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Appearance & Data</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <p className="font-bold text-slate-900 dark:text-white">Theme</p>
              <p className="mt-1 text-sm text-slate-500">Current theme: {state.settings.theme}</p>
              <div className="mt-3 flex gap-2">
                <Button variant={state.settings.theme === 'light' ? 'primary' : 'secondary'} onClick={() => updateSettings({ theme: 'light' })}>Light</Button>
                <Button variant={state.settings.theme === 'dark' ? 'primary' : 'secondary'} onClick={() => updateSettings({ theme: 'dark' })}>Dark</Button>
              </div>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-950 dark:bg-rose-950/20">
              <p className="font-bold text-rose-700 dark:text-rose-300">Reset application data</p>
              <p className="mt-1 text-sm text-rose-600 dark:text-rose-300">This clears localStorage and restores demo data.</p>
              <Button variant="danger" className="mt-3" onClick={clearAllData}><Trash2 size={18} /> Clear All Data</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
