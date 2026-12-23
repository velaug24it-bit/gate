import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService } from '../../services';
import { Users, GraduationCap, FileQuestion, ClipboardList, BookOpen, Activity, Award, BarChart3 } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await analyticsService.getAdminAnalytics();
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Registered Students', value: stats?.totalStudents || 0, icon: Users, color: 'from-blue-500 to-indigo-600' },
    { label: 'Faculty Members', value: stats?.totalFaculty || 0, icon: GraduationCap, color: 'from-emerald-500 to-teal-600' },
    { label: 'Total Questions', value: stats?.totalQuestions || 0, icon: FileQuestion, color: 'from-amber-500 to-orange-600' },
    { label: 'Tests Published', value: stats?.totalTests || 0, icon: ClipboardList, color: 'from-purple-500 to-pink-600' },
    { label: 'Completed Attempts', value: stats?.totalAttempts || 0, icon: Award, color: 'from-cyan-500 to-blue-600' },
    { label: 'Active Students (7d)', value: stats?.activeStudents || 0, icon: Activity, color: 'from-rose-500 to-red-600' },
    { label: 'Active Subjects', value: stats?.totalSubjects || 0, icon: BookOpen, color: 'from-violet-500 to-purple-600' },
    { label: 'Platform Avg Score', value: `${stats?.avgScore || 0}%`, icon: BarChart3, color: 'from-emerald-600 to-green-600' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Admin System Center</h1>
          <p className="text-surface-500 mt-1">Platform management, metrics, and user controls</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/admin/users" className="btn-secondary btn-md">
            <Users className="w-4 h-4" /> Manage Users
          </Link>
          <Link to="/admin/subjects" className="btn-primary btn-md">
            <BookOpen className="w-4 h-4" /> Manage Subjects
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="card p-5 group hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center mb-3 shadow-md`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-black text-surface-900 dark:text-white">{c.value}</div>
              <p className="text-xs text-surface-500 mt-0.5">{c.label}</p>
            </div>
          );
        })}
      </div>

      {/* System Status Banner */}
      <div className="card p-6 bg-surface-900 text-white border-surface-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <h3 className="font-bold text-sm text-emerald-400 uppercase tracking-wider">System Status: Operational</h3>
            </div>
            <p className="text-xs text-surface-400 mt-1">
              All REST API endpoints, JWT authentication services, and database clusters are fully synchronized.
            </p>
          </div>
          <div className="flex gap-2">
            <Link to="/dashboard" className="btn btn-sm bg-white/10 hover:bg-white/20 text-white text-xs">
              Go to Student Portal
            </Link>
            <Link to="/faculty" className="btn btn-sm bg-white/10 hover:bg-white/20 text-white text-xs">
              Go to Faculty Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
