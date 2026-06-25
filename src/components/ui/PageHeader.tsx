import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export const PageHeader = ({ title, description, action }: PageHeaderProps) => {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">StudyFlow AI</p>
        <h1 className="text-3xl font-black text-slate-950 dark:text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">{description}</p>
      </div>
      {action}
    </div>
  );
};
