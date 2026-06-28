import { Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';

export const DictationResults = () => {
  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Dictation Results"
        description="View dictation submissions, mistakes, percentages and suspicious activity after the dictation flow is connected to Supabase."
        action={<Button variant="secondary"><Download size={18} /> Export PDF</Button>}
      />

      <Card>
        <div className="text-center">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">No dictation results yet</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            This page is prepared for the professor side. Once students submit dictations, their text, mistakes and final percentage will be displayed here.
          </p>
        </div>
      </Card>
    </div>
  );
};
