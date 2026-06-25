import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3, Brain, CheckCircle2, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { useApp } from '../context/AppContext';
import { getInsights, getPomodoroData, getSubjectProgressData, getTaskChartData, getWeeklyStudyData } from '../utils/analytics';

export const Analytics = () => {
  const { state } = useApp();
  const insights = getInsights(state);
  const weeklyStudyData = getWeeklyStudyData(state);
  const taskChartData = getTaskChartData(state);
  const subjectProgressData = getSubjectProgressData(state);
  const pomodoroData = getPomodoroData(state);

  return (
    <div className="page-shell">
      <PageHeader title="Analytics" description="Understand your study patterns, completion rate and the next subject to focus on." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Completion Rate" value={`${insights.completionRate}%`} icon={CheckCircle2} />
        <StatCard title="Most Studied" value={insights.mostStudiedSubject} icon={TrendingUp} />
        <StatCard title="Lowest Progress" value={insights.lowestProgressSubject} icon={BarChart3} />
        <StatCard title="Next Focus" value={insights.suggestedFocusSubject} icon={Brain} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Weekly Study Hours</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyStudyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hours" stroke="currentColor" strokeWidth={3} className="text-indigo-600" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Task Completion</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={taskChartData} dataKey="value" nameKey="name" outerRadius={100} fill="currentColor" className="text-indigo-500" label />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Subject Progress</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectProgressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="progress" fill="currentColor" className="text-cyan-600" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Pomodoro Sessions</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pomodoroData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sessions" fill="currentColor" className="text-emerald-600" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
