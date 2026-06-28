import { Download, Eye } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';

const demoRows = [
  { name: 'Example Student', score: '8/10', percentage: '80%', tabSwitches: 0, status: 'Completed' },
  { name: 'Suspicious Example', score: '6/10', percentage: '60%', tabSwitches: 2, status: 'Suspicious' }
];

export const QuizResults = () => {
  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Quiz Results"
        description="After Supabase is connected, this page will display saved quiz submissions, scores, percentages and tab switch activity."
        action={<Button variant="secondary"><Download size={18} /> Export PDF</Button>}
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Student</th>
                <th className="py-3 pr-4">Score</th>
                <th className="py-3 pr-4">Percentage</th>
                <th className="py-3 pr-4">Tab switches</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {demoRows.map((row) => (
                <tr key={row.name} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                  <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white">{row.name}</td>
                  <td className="py-4 pr-4">{row.score}</td>
                  <td className="py-4 pr-4">{row.percentage}</td>
                  <td className="py-4 pr-4">{row.tabSwitches}</td>
                  <td className="py-4 pr-4">{row.status}</td>
                  <td className="py-4 pr-4"><Button variant="ghost"><Eye size={17} /> View</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
