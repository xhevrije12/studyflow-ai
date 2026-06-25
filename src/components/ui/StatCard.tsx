import { LucideIcon } from 'lucide-react';
import { Card } from './Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  note?: string;
}

export const StatCard = ({ title, value, icon: Icon, note }: StatCardProps) => {
  return (
    <Card className="transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{value}</h3>
          {note && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{note}</p>}
        </div>
        <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300">
          <Icon size={22} />
        </div>
      </div>
    </Card>
  );
};
