export const ProgressBar = ({ value, color = '#4f46e5' }: { value: number; color?: string }) => {
  const safeValue = Math.min(100, Math.max(0, value));
  return (
    <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div className="h-full rounded-full transition-all" style={{ width: `${safeValue}%`, backgroundColor: color }} />
    </div>
  );
};
