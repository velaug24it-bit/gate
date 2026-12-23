import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { analyticsService, resultService, testService } from '../../services';
import {
  BookOpen, Target, Trophy, Flame, Zap, TrendingUp,
  ArrowRight, Clock, CheckCircle, AlertTriangle, BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDate, getScoreColor } from '../../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, testsRes] = await Promise.all([
          analyticsService.getStudentAnalytics(),
          testService.getAll(),
        ]);
        setAnalytics(analyticsRes.data.data);
        setTests(testsRes.data.data?.slice(0, 5) || []);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statsCards = [
    { label: 'Tests Taken', value: analytics?.overview?.testsAttempted || 0, icon: Target, color: 'from-blue-500 to-blue-600' },
    { label: 'Avg Score', value: `${analytics?.overview?.avgScore || 0}%`, icon: BarChart3, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Accuracy', value: `${analytics?.overview?.avgAccuracy || 0}%`, icon: CheckCircle, color: 'from-amber-500 to-amber-600' },
    { label: 'Streak', value: `${user?.streak || 0} days`, icon: Flame, color: 'from-red-500 to-orange-500' },
    { label: 'XP Points', value: user?.xp || 0, icon: Zap, color: 'from-purple-500 to-purple-600' },
    { label: 'Best Score', value: `${analytics?.overview?.bestScore || 0}%`, icon: Trophy, color: 'from-yellow-500 to-yellow-600' },
  ];

  if (loading) {
    return (
      <div className="page-container">
        <div className="space-y-6">
          <div className="skeleton h-24 rounded-2xl"></div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl"></div>)}
          </div>
          <div className="skeleton h-64 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="card p-6 bg-gradient-to-r from-primary-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative">
          <h1 className="text-2xl font-bold mb-1">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-white/80">Continue your GATE preparation. Consistency is the key!</p>
          <Link to="/subjects" className="btn btn-sm bg-white/20 hover:bg-white/30 text-white mt-4 backdrop-blur-sm">
            Continue Learning <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card p-4 group hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-surface-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="section-title mb-4">Score Progression</h2>
          {analytics?.scoreProgression?.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={analytics.scoreProgression}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-surface-200 dark:stroke-surface-800" />
                <XAxis dataKey="test" tick={{ fontSize: 11 }} className="text-surface-500" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} className="text-surface-500" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--color-surface-900)', border: 'none', borderRadius: '12px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 5 }} activeDot={{ r: 7 }} />
                <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-surface-400">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Take your first test to see your progress chart</p>
                <Link to="/tests" className="btn-primary btn-sm mt-3">Browse Tests</Link>
              </div>
            </div>
          )}
        </div>

        {/* Weak Topics / Recommendations */}
        <div className="card p-6">
          <h2 className="section-title mb-4">Needs Improvement</h2>
          {analytics?.weakTopics?.length > 0 ? (
            <div className="space-y-3">
              {analytics.weakTopics.slice(0, 5).map((topic, i) => (
                <div key={i} className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-surface-900 dark:text-surface-100">{topic.topic}</p>
                    <span className="text-sm font-bold text-red-500">{topic.accuracy}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-red-200 dark:bg-red-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: `${topic.accuracy}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-surface-400">
              <div className="text-center">
                <AlertTriangle className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p className="text-sm">Complete some tests to see weak areas</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Tests */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Available Tests</h2>
            <Link to="/tests" className="text-sm text-primary-600 font-medium hover:underline">View All</Link>
          </div>
          {tests.length > 0 ? (
            <div className="space-y-3">
              {tests.filter(t => !t.attempt?.status || t.attempt?.status !== 'submitted').slice(0, 4).map((test, i) => (
                <Link key={i} to={`/exam/${test._id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">{test.title}</p>
                    <p className="text-xs text-surface-500">{test.questionsCount || test.questions?.length} Qs · {test.duration} min</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-surface-400 group-hover:text-primary-500 transition-colors" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-surface-400 py-8 text-center">No tests available yet</p>
          )}
        </div>

        {/* Recent Results */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Recent Results</h2>
            <Link to="/results" className="text-sm text-primary-600 font-medium hover:underline">View All</Link>
          </div>
          {analytics?.recentResults?.length > 0 ? (
            <div className="space-y-3">
              {analytics.recentResults.slice(0, 4).map((result, i) => (
                <Link key={i} to={`/results/${result._id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    result.percentage >= 70 ? 'bg-emerald-500/10' : result.percentage >= 50 ? 'bg-amber-500/10' : 'bg-red-500/10'
                  }`}>
                    <span className={`text-sm font-bold ${getScoreColor(result.percentage)}`}>{result.percentage}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">{result.test?.title || 'Test'}</p>
                    <p className="text-xs text-surface-500">Score: {result.score}/{result.totalMarks} · {formatDate(result.createdAt)}</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-surface-400 group-hover:text-primary-500 transition-colors" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-surface-400 py-8 text-center">No results yet. Take a test!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
