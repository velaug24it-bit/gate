import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resultService } from '../../services';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, CheckCircle, XCircle, Minus, Clock, BarChart3, Target, Dumbbell, RotateCcw } from 'lucide-react';
import { formatDuration, getScoreColor } from '../../utils/helpers';

const COLORS = ['#10b981', '#ef4444', '#94a3b8'];

const ResultDetail = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try { const res = await resultService.getById(id); setResult(res.data.data); }
      catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="page-container"><div className="skeleton h-96 rounded-2xl"></div></div>;
  if (!result) return <div className="page-container text-center py-20 text-surface-500">Result not found</div>;

  const pieData = [
    { name: 'Correct', value: result.correct },
    { name: 'Incorrect', value: result.incorrect },
    { name: 'Unattempted', value: result.unattempted },
  ];

  const subjectData = (result.subjectAnalysis || []).map(sa => ({
    name: sa.subjectName?.split(' ').slice(0, 2).join(' ') || 'N/A',
    accuracy: sa.accuracy,
    correct: sa.correct,
    total: sa.total,
  }));

  return (
    <div className="page-container animate-fade-in">
      <Link to="/results" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Results
      </Link>

      {/* Score card */}
      <div className="card p-8 text-center mb-6 bg-gradient-to-br from-primary-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 rounded-full -top-32 -right-32 w-64 h-64"></div>
        <div className="relative">
          <h1 className="text-lg font-medium opacity-80 mb-2">Your Score</h1>
          <p className="text-6xl font-extrabold mb-1">{result.score} <span className="text-2xl opacity-60">/ {result.totalMarks}</span></p>
          <p className="text-2xl font-bold">{result.percentage}%</p>
          <div className="flex items-center justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> {result.correct} Correct</div>
            <div className="flex items-center gap-1"><XCircle className="w-4 h-4" /> {result.incorrect} Wrong</div>
            <div className="flex items-center gap-1"><Minus className="w-4 h-4" /> {result.unattempted} Skipped</div>
          </div>
          <div className="mt-4 text-sm opacity-70">
            <Clock className="w-4 h-4 inline mr-1" /> Time: {formatDuration(result.timeTaken)} · Accuracy: {result.accuracy}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie chart */}
        <div className="card p-6">
          <h2 className="section-title mb-4">Answer Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Subject breakdown */}
        <div className="card p-6">
          <h2 className="section-title mb-4">Subject Performance</h2>
          {subjectData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={subjectData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-surface-200 dark:stroke-surface-800" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="accuracy" fill="#6366f1" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-surface-400 text-center py-8">No subject data</p>}
        </div>
      </div>

      {/* Topic analysis */}
      {result.topicAnalysis?.length > 0 && (
        <div className="card p-6 mt-6">
          <h2 className="section-title mb-4">Topic-wise Analysis</h2>
          <div className="space-y-3">
            {result.topicAnalysis.map((ta, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-sm font-medium text-surface-700 dark:text-surface-300 w-48 truncate">{ta.topicName}</span>
                <div className="flex-1 h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${ta.accuracy >= 70 ? 'bg-emerald-500' : ta.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${ta.accuracy}%` }}></div>
                </div>
                <span className={`text-sm font-bold w-12 text-right ${getScoreColor(ta.accuracy)}`}>{ta.accuracy}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 mt-6">
        <Link to="/performance" className="btn-primary btn-md"><BarChart3 className="w-4 h-4" /> View Analytics</Link>
        <Link to="/practice" className="btn-secondary btn-md"><Dumbbell className="w-4 h-4" /> Practice Weak Topics</Link>
        <Link to="/tests" className="btn-outline btn-md"><RotateCcw className="w-4 h-4" /> Retry Test</Link>
      </div>
    </div>
  );
};

export default ResultDetail;
