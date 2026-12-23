import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ROLES } from './utils/constants';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import ExamLayout from './layouts/ExamLayout';
import FacultyLayout from './layouts/FacultyLayout';
import AdminLayout from './layouts/AdminLayout';

// Public
import LandingPage from './pages/public/LandingPage';
import NotFound from './pages/public/NotFound';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Student
import Dashboard from './pages/student/Dashboard';
import Subjects from './pages/student/Subjects';
import SubjectDetail from './pages/student/SubjectDetail';
import Learning from './pages/student/Learning';
import Practice from './pages/student/Practice';
import MockTests from './pages/student/MockTests';
import ExamRoom from './pages/student/ExamRoom';
import Results from './pages/student/Results';
import ResultDetail from './pages/student/ResultDetail';
import Performance from './pages/student/Performance';
import StudyPlan from './pages/student/StudyPlan';
import Leaderboard from './pages/student/Leaderboard';
import AIAssistant from './pages/student/AIAssistant';
import Notifications from './pages/student/Notifications';
import Profile from './pages/student/Profile';

// Faculty
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyStudentTracker from './pages/faculty/FacultyStudentTracker';
import StudyMaterialManager from './pages/faculty/StudyMaterialManager';
import StudyMaterialForm from './pages/faculty/StudyMaterialForm';
import QuestionManager from './pages/faculty/QuestionManager';
import QuestionForm from './pages/faculty/QuestionForm';
import TestManager from './pages/faculty/TestManager';
import TestForm from './pages/faculty/TestForm';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManager from './pages/admin/UserManager';
import SubjectManager from './pages/admin/SubjectManager';

// Loading spinner
const LoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-surface-500 font-medium">Loading GATEPrep...</p>
    </div>
  </div>
);

// Protected Route
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) {
    if (user.role === ROLES.STUDENT) return <Navigate to="/dashboard" replace />;
    if (user.role === ROLES.FACULTY) return <Navigate to="/faculty" replace />;
    if (user.role === ROLES.ADMIN) return <Navigate to="/admin" replace />;
  }

  return children;
};

// Guest Route
const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (user) {
    if (user.role === ROLES.STUDENT) return <Navigate to="/dashboard" replace />;
    if (user.role === ROLES.FACULTY) return <Navigate to="/faculty" replace />;
    if (user.role === ROLES.ADMIN) return <Navigate to="/admin" replace />;
  }

  return children;
};

function App() {
  const { loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
      </Route>

      {/* Student Routes */}
      <Route element={<ProtectedRoute roles={[ROLES.STUDENT]}><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/subjects/:id" element={<SubjectDetail />} />
        <Route path="/learn/:topicId" element={<Learning />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/:topicId" element={<Practice />} />
        <Route path="/tests" element={<MockTests />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:id" element={<ResultDetail />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/study-plan" element={<StudyPlan />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Exam Route - Full Screen */}
      <Route path="/exam/:testId" element={
        <ProtectedRoute roles={[ROLES.STUDENT]}>
          <ExamLayout><ExamRoom /></ExamLayout>
        </ProtectedRoute>
      } />

      {/* Faculty Routes */}
      <Route element={<ProtectedRoute roles={[ROLES.FACULTY, ROLES.ADMIN]}><FacultyLayout /></ProtectedRoute>}>
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/faculty/students" element={<FacultyStudentTracker />} />
        <Route path="/faculty/materials" element={<StudyMaterialManager />} />
        <Route path="/faculty/materials/new" element={<StudyMaterialForm />} />
        <Route path="/faculty/materials/:id/edit" element={<StudyMaterialForm />} />
        <Route path="/faculty/questions" element={<QuestionManager />} />
        <Route path="/faculty/questions/new" element={<QuestionForm />} />
        <Route path="/faculty/questions/:id/edit" element={<QuestionForm />} />
        <Route path="/faculty/tests" element={<TestManager />} />
        <Route path="/faculty/tests/new" element={<TestForm />} />
        <Route path="/faculty/tests/:id/edit" element={<TestForm />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute roles={[ROLES.ADMIN]}><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManager />} />
        <Route path="/admin/subjects" element={<SubjectManager />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
