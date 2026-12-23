import { useState, useEffect } from 'react';
import { analyticsService } from '../../services';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Target, TrendingUp, Flame, Zap, Award, AlertTriangle, CheckCircle } from 'lucide-react';
import { getScoreColor } from '../../utils/helpers';

const Performance = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try { const res = await analyticsService.getStudentAnalytics(); setAnalytics(res.data.data); }
      catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading) return <div className="page-container"><div className="space-y-6">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-48 rounded-2xl"></div>)}</div></div>;

  const overview = analytics?.overview || {};
  const subjectPerf = analytics?.subjectPerformance || [];
  const radarData = subjectPerf.slice(0, 8).map(s => ({ subject: s.subject.split(' ').slice(0, 2).join(' '), accuracy: s.accuracy }));

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">Performance Analytics</h1>
      <p className="text-surface-500 mb-6">Track your preparation progress</p>

      {/* Overview stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: 'Avg Score', value: `${overview.avgScore}%`, icon: Target, color: 'from-blue-500 to-blue-600' },
          { label: 'Accuracy', value: `${overview.avgAccuracy}%`, icon: CheckCircle, color: 'from-emerald-500 to-emerald-600' },
          { label: 'Tests', value: overview.testsAttempted, icon: TrendingUp, color: 'from-purple-500 to-purple-600' },
          { label: 'Best Score', value: `${overview.bestScore}%`, icon: Award, color: 'from-amber-500 to-amber-600' },
          { label: 'Streak', value: `${overview.streak} days`, icon: Flame, color: 'from-red-500 to-orange-500' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card p-4">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-2`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <p className="text-xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-surface-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Score trend */}
        <div className="card p-6">
          <h2 className="section-title mb-4">Score Trend</h2>
          {analytics?.scoreProgression?.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={analytics.scoreProgression}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-surface-200 dark:stroke-surface-800" />
                <XAxis dataKey="test" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1' }} />
                <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          ) : <p className="text-surface-400 text-center py-16">No data yet</p>}
        </div>

        {/* Radar chart */}
        <div className="card p-6">
          <h2 className="section-title mb-4">Subject Radar</h2>
          {radarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData}>
                <PolarGrid className="stroke-surface-200 dark:stroke-surface-700" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis domain={[0, 100]} />
                <Radar dataKey="accuracy" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          ) : <p className="text-surface-400 text-center py-16">Complete tests to see your subject profile</p>}
        </div>
      </div>

      {/* Subject performance bars */}
      <div className="card p-6 mb-6">
        <h2 className="section-title mb-4">Subject Performance</h2>
        {subjectPerf.length > 0 ? (
          <div className="space-y-4">
            {subjectPerf.map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-sm font-medium text-surface-700 dark:text-surface-300 w-56 truncate">{s.subject}</span>
                <div className="flex-1 h-3 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-700 ${s.accuracy >= 70 ? 'bg-emerald-500' : s.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${s.accuracy}%` }}></div>
                </div>
                <span className={`text-sm font-bold w-12 text-right ${getScoreColor(s.accuracy)}`}>{s.accuracy}%</span>
              </div>
            ))}
          </div>
        ) : <p className="text-surface-400 text-center py-8">No subject data yet</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weak topics */}
        <div className="card p-6">
          <h2 className="section-title mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-500" /> Weak Topics</h2>
          {analytics?.weakTopics?.length > 0 ? (
            <div className="space-y-3">
              {analytics.weakTopics.slice(0, 8).map((t, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-red-50 dark:bg-red-500/5 border border-red-100 dark:border-red-500/10">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{t.topic}</span>
                  <span className="text-sm font-bold text-red-500">{t.accuracy}%</span>
                </div>
              ))}
            </div>
          ) : <p className="text-surface-400 text-center py-8">No weak topics identified</p>}
        </div>

        {/* Strong topics */}
        <div className="card p-6">
          <h2 className="section-title mb-4 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-500" /> Strong Topics</h2>
          {analytics?.strongTopics?.length > 0 ? (
            <div className="space-y-3">
              {analytics.strongTopics.slice(0, 8).map((t, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-100 dark:border-emerald-500/10">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{t.topic}</span>
                  <span className="text-sm font-bold text-emerald-500">{t.accuracy}%</span>
                </div>
              ))}
            </div>
          ) : <p className="text-surface-400 text-center py-8">Score 80%+ to see strong topics</p>}
        </div>
      </div>
    </div>
  );
};

export default Performance;
