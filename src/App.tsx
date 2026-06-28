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

import { TeacherLogin } from './pages/auth/TeacherLogin';
import { TeacherRegister } from './pages/auth/TeacherRegister';

import { PublicDictationPage } from './pages/public/PublicDictationPage';
import { PublicQuizPage } from './pages/public/PublicQuizPage';

import { CreateDictation } from './pages/teacher/CreateDictation';
import { CreateQuiz } from './pages/teacher/CreateQuiz';
import { DictationResults } from './pages/teacher/DictationResults';
import { QuizResults } from './pages/teacher/QuizResults';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />

    <Route path="/teacher-login" element={<TeacherLogin />} />
    <Route path="/teacher-register" element={<TeacherRegister />} />

    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/subjects" element={<Subjects />} />
    <Route path="/planner" element={<StudyPlanner />} />
    <Route path="/tasks" element={<Tasks />} />
    <Route path="/notes" element={<Notes />} />
    <Route path="/pomodoro" element={<Pomodoro />} />
    <Route path="/analytics" element={<Analytics />} />
    <Route path="/settings" element={<Settings />} />

    <Route path="/teacher" element={<TeacherDashboard />} />
    <Route path="/teacher/create-quiz" element={<CreateQuiz />} />
    <Route path="/teacher/quiz-results" element={<QuizResults />} />
    <Route path="/teacher/create-dictation" element={<CreateDictation />} />
    <Route path="/teacher/dictation-results" element={<DictationResults />} />

    <Route path="/quiz/:shareCode" element={<PublicQuizPage />} />
    <Route path="/dictation/:shareCode" element={<PublicDictationPage />} />

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  const location = useLocation();

  const isPublicPage =
    location.pathname === '/' ||
    location.pathname === '/teacher-login' ||
    location.pathname === '/teacher-register' ||
    location.pathname.startsWith('/quiz/') ||
    location.pathname.startsWith('/dictation/');

  if (isPublicPage) return <AppRoutes />;

  return (
    <AppLayout>
      <AppRoutes />
    </AppLayout>
  );
}