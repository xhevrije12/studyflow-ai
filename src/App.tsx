import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Analytics } from './pages/Analytics';
import { Dashboard } from './pages/Dashboard';
import { LandingPage } from './pages/LandingPage';
import { Notes } from './pages/Notes';
import { Pomodoro } from './pages/Pomodoro';
import { Settings } from './pages/Settings';
import { StudyPlanner } from './pages/StudyPlanner';
import { Subjects } from './pages/Subjects';
import { Tasks } from './pages/Tasks';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/subjects" element={<Subjects />} />
    <Route path="/planner" element={<StudyPlanner />} />
    <Route path="/tasks" element={<Tasks />} />
    <Route path="/notes" element={<Notes />} />
    <Route path="/pomodoro" element={<Pomodoro />} />
    <Route path="/analytics" element={<Analytics />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  const location = useLocation();
  if (location.pathname === '/') return <AppRoutes />;

  return (
    <AppLayout>
      <AppRoutes />
    </AppLayout>
  );
}
