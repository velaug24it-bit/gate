import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService, testService, questionService, subjectService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import {
  FileQuestion, ClipboardList, Users, Plus, ArrowRight, BookOpen,
  CheckCircle, BarChart3, Upload, Sparkles, UserCheck
} from 'lucide-react';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const { toast } = useNotification();
  const [stats, setStats] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [recentQuestions, setRecentQuestions] = useState([]);
  const [recentTests, setRecentTests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [statRes, qRes, tRes, subRes] = await Promise.all([
        analyticsService.getFacultyAnalytics(),
        questionService.getAll({ limit: 5 }),
        testService.getAll({ limit: 5 }),
        subjectService.getAll(),
      ]);
      setStats(statRes.data.data);
      setRecentQuestions(qRes.data.data || []);
      setRecentTests(tRes.data.data || []);
      setSubjects(subRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleClaimSubject = async (subjectId) => {
    try {
      await subjectService.update(subjectId, { faculty: user.id });
      toast.success('Assigned you as the faculty mentor for this subject!');
      fetchData();
    } catch (err) {
      toast.error('Failed to assign subject');
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  const myAssignedSubjects = subjects.filter(
    s => s.faculty?._id === user?.id || s.faculty?.id === user?.id || s.faculty === user?.id
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="card p-6 bg-gradient-to-r from-primary-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="badge bg-white/20 text-white text-xs mb-1">Faculty & Teacher Center</span>
          <h1 className="text-2xl font-bold">Welcome, {user?.name || 'Professor'}!</h1>
          <p className="text-sm text-white/80 mt-0.5">
            {user?.college || 'Faculty Mentor'} · Department of {user?.department || 'CSE'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/faculty/materials/new" className="btn btn-sm bg-white text-primary-700 hover:bg-white/90">
            <Upload className="w-4 h-4" /> Upload Study Material
          </Link>
          <Link to="/faculty/students" className="btn btn-sm bg-white/10 hover:bg-white/20 text-white">
            <Users className="w-4 h-4" /> Track Student Activity
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
            <FileQuestion className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-surface-500 font-medium">Questions Created</p>
            <h2 className="text-3xl font-extrabold text-surface-900 dark:text-white mt-1">
              {stats?.questionsCreated || 0}
            </h2>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-surface-500 font-medium">Tests Published</p>
            <h2 className="text-3xl font-extrabold text-surface-900 dark:text-white mt-1">
              {stats?.testsCreated || 0}
            </h2>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-surface-500 font-medium">Student Attempts</p>
            <h2 className="text-3xl font-extrabold text-surface-900 dark:text-white mt-1">
              {stats?.totalAttempts || 0}
            </h2>
          </div>
        </div>
      </div>

      {/* My Assigned Subjects & Claimable Subjects */}
      <div className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg text-surface-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary-500" /> My Course Subjects & Mentorship
            </h2>
            <p className="text-xs text-surface-500 mt-0.5">
              Subjects where you are currently designated as the active faculty teacher
            </p>
          </div>
          <Link to="/faculty/materials" className="text-xs text-primary-600 font-semibold hover:underline">
            Manage Study Materials →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => {
            const isMine = sub.faculty?._id === user?.id || sub.faculty?.id === user?.id || sub.faculty === user?.id;

            return (
              <div
                key={sub._id}
                className={`p-4 rounded-2xl border transition-all ${
                  isMine
                    ? 'border-primary-300 dark:border-primary-700/60 bg-primary-50/20 dark:bg-primary-950/20 shadow-sm'
                    : 'border-surface-200 dark:border-surface-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="font-bold text-sm text-surface-900 dark:text-white line-clamp-1">{sub.name}</span>
                  {isMine ? (
                    <span className="badge bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
                      ✓ Assigned to You
                    </span>
                  ) : (
                    <span className="badge bg-surface-100 text-surface-500 text-[10px]">
                      {sub.faculty?.name || 'Unassigned'}
                    </span>
                  )}
                </div>

                <p className="text-xs text-surface-500 line-clamp-2 mb-3">{sub.description}</p>

                <div className="flex items-center justify-between text-xs text-surface-400 border-t border-surface-100 dark:border-surface-800 pt-2.5">
                  <span>{sub.topicsCount || 0} Topics</span>
                  <span>{sub.materialsCount || 0} Materials</span>

                  {!isMine && (
                    <button
                      onClick={() => handleClaimSubject(sub._id)}
                      className="text-primary-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <UserCheck className="w-3.5 h-3.5" /> Claim Subject
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Questions */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-surface-900 dark:text-white text-lg">Recent Questions</h2>
            <Link to="/faculty/questions" className="text-xs text-primary-600 font-semibold hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentQuestions.map((q) => (
              <div key={q._id} className="p-3.5 rounded-xl border border-surface-100 dark:border-surface-800 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge bg-primary-500/10 text-primary-600 text-[10px]">{q.type}</span>
                    <span className="badge bg-surface-200 dark:bg-surface-800 text-[10px]">{q.difficulty}</span>
                    <span className="text-xs text-surface-400">{q.subject?.name}</span>
                  </div>
                  <p className="text-sm font-medium text-surface-900 dark:text-white truncate">{q.questionText}</p>
                </div>
                <Link to={`/faculty/questions/${q._id}/edit`} className="btn-secondary btn-sm text-xs">Edit</Link>
              </div>
            ))}
          </div>
        </div>

        {/* Tests */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-surface-900 dark:text-white text-lg">Active Tests</h2>
            <Link to="/faculty/tests" className="text-xs text-primary-600 font-semibold hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentTests.map((t) => (
              <div key={t._id} className="p-3.5 rounded-xl border border-surface-100 dark:border-surface-800 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-surface-900 dark:text-white truncate">{t.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-surface-500 mt-1">
                    <span>{t.duration} mins</span>
                    <span>{t.questions?.length || 0} questions</span>
                    <span className="badge bg-emerald-500/10 text-emerald-500 text-[10px]">Published</span>
                  </div>
                </div>
                <Link to={`/faculty/tests/${t._id}/edit`} className="btn-secondary btn-sm text-xs">Configure</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
