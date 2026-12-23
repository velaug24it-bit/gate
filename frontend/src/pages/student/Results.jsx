import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resultService } from '../../services';
import { ClipboardList, ArrowRight, TrendingUp } from 'lucide-react';
import { formatDate, getScoreColor } from '../../utils/helpers';

const Results = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try { const res = await resultService.getMyResults(); setResults(res.data.data || []); }
      catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">My Results</h1>
      <p className="text-surface-500 mb-6">Review your test performance</p>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl"></div>)}</div>
      ) : results.length === 0 ? (
        <div className="text-center py-16"><ClipboardList className="w-12 h-12 mx-auto mb-3 text-surface-300" /><p className="text-surface-400">No results yet. Take a test!</p><Link to="/tests" className="btn-primary btn-sm mt-4">Browse Tests</Link></div>
      ) : (
        <div className="space-y-3">
          {results.map(r => (
            <Link key={r._id} to={`/results/${r._id}`} className="card-hover p-5 flex items-center gap-4 group">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${r.percentage >= 70 ? 'bg-emerald-500/10' : r.percentage >= 50 ? 'bg-amber-500/10' : 'bg-red-500/10'}`}>
                <span className={`text-xl font-bold ${getScoreColor(r.percentage)}`}>{r.percentage}%</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-surface-900 dark:text-white truncate">{r.test?.title}</h3>
                <div className="flex items-center gap-3 text-sm text-surface-500 mt-0.5">
                  <span>Score: {r.score}/{r.totalMarks}</span>
                  <span>Accuracy: {r.accuracy}%</span>
                  <span>{formatDate(r.createdAt)}</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-surface-400 group-hover:text-primary-500 transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
