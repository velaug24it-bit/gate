import { useState, useEffect } from 'react';
import { leaderboardService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { Trophy, Medal, Award, Flame, Zap, User, Star } from 'lucide-react';
import { getInitials } from '../../utils/helpers';

const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [period, setPeriod] = useState('overall');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const res = await leaderboardService.get({ period });
        setLeaderboard(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, [period]);

  const getRankBadge = (rank) => {
    if (rank === 1) return <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-bold flex items-center justify-center shadow-lg shadow-amber-400/30">🥇 1</div>;
    if (rank === 2) return <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-900 font-bold flex items-center justify-center shadow-md">🥈 2</div>;
    if (rank === 3) return <div className="w-8 h-8 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shadow-md">🥉 3</div>;
    return <div className="w-8 h-8 rounded-full bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 font-bold flex items-center justify-center text-sm">{rank}</div>;
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-7 h-7 text-amber-500" /> Leaderboard
          </h1>
          <p className="text-surface-500 mt-1">See how you rank against top GATE aspirants nationwide</p>
        </div>

        {/* Period Filter */}
        <div className="flex bg-surface-100 dark:bg-surface-800 p-1 rounded-xl w-fit">
          {['overall', 'monthly', 'weekly'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                period === p ? 'bg-white dark:bg-surface-900 text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium (if >= 3 items) */}
      {!loading && leaderboard.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Rank 2 */}
          <div className="card p-6 flex flex-col items-center justify-center text-center order-2 md:order-1 border-slate-200 dark:border-slate-800">
            <div className="text-2xl mb-2">🥈</div>
            <div className="w-14 h-14 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-md">
              {getInitials(leaderboard[1]?.student?.name)}
            </div>
            <h3 className="font-bold text-surface-900 dark:text-white">{leaderboard[1]?.student?.name}</h3>
            <p className="text-xs text-surface-500">{leaderboard[1]?.student?.college || 'GATE Aspirant'}</p>
            <div className="mt-3 px-3 py-1 bg-surface-100 dark:bg-surface-800 rounded-full text-xs font-bold text-primary-600 dark:text-primary-400">
              {leaderboard[1]?.avgScore}% Avg Score
            </div>
          </div>

          {/* Rank 1 */}
          <div className="card p-6 flex flex-col items-center justify-center text-center order-1 md:order-2 bg-gradient-to-b from-amber-500/10 to-transparent border-amber-500/30">
            <div className="text-3xl mb-2 animate-bounce">👑</div>
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-2 shadow-xl shadow-amber-500/30 ring-4 ring-amber-400/30">
              {getInitials(leaderboard[0]?.student?.name)}
            </div>
            <h3 className="font-bold text-lg text-surface-900 dark:text-white">{leaderboard[0]?.student?.name}</h3>
            <p className="text-xs text-surface-500">{leaderboard[0]?.student?.college || 'GATE Aspirant'}</p>
            <div className="mt-3 px-4 py-1.5 bg-amber-500 text-white rounded-full text-xs font-bold shadow-md shadow-amber-500/20">
              {leaderboard[0]?.avgScore}% Top Score
            </div>
          </div>

          {/* Rank 3 */}
          <div className="card p-6 flex flex-col items-center justify-center text-center order-3 md:order-3 border-amber-700/20">
            <div className="text-2xl mb-2">🥉</div>
            <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-md">
              {getInitials(leaderboard[2]?.student?.name)}
            </div>
            <h3 className="font-bold text-surface-900 dark:text-white">{leaderboard[2]?.student?.name}</h3>
            <p className="text-xs text-surface-500">{leaderboard[2]?.student?.college || 'GATE Aspirant'}</p>
            <div className="mt-3 px-3 py-1 bg-surface-100 dark:bg-surface-800 rounded-full text-xs font-bold text-primary-600 dark:text-primary-400">
              {leaderboard[2]?.avgScore}% Avg Score
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl"></div>)}
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="p-12 text-center text-surface-400">
            <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No tests submitted for this leaderboard category yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 text-xs uppercase tracking-wider border-b border-surface-100 dark:border-surface-800">
                <tr>
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">College</th>
                  <th className="px-6 py-4 text-center">Tests Taken</th>
                  <th className="px-6 py-4 text-center">Avg Accuracy</th>
                  <th className="px-6 py-4 text-right">Avg Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {leaderboard.map((entry) => {
                  const isCurrent = entry.student?.id === user?.id || entry.student?._id === user?.id;
                  return (
                    <tr
                      key={entry.rank}
                      className={`hover:bg-surface-50/80 dark:hover:bg-surface-800/50 transition-colors ${
                        isCurrent ? 'bg-primary-50/60 dark:bg-primary-950/20 font-semibold' : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        {getRankBadge(entry.rank)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                            {getInitials(entry.student?.name)}
                          </div>
                          <div>
                            <div className="font-bold text-surface-900 dark:text-white flex items-center gap-1.5">
                              {entry.student?.name}
                              {isCurrent && <span className="badge bg-primary-500 text-white text-[10px] py-0 px-1.5">You</span>}
                            </div>
                            <div className="text-xs text-surface-400">{entry.student?.xp || 0} XP</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-surface-600 dark:text-surface-400">
                        {entry.student?.college || '—'}
                      </td>
                      <td className="px-6 py-4 text-center text-surface-700 dark:text-surface-300">
                        {entry.testsAttempted}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="badge bg-emerald-500/10 text-emerald-500 font-bold">
                          {entry.avgAccuracy}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-primary-600 dark:text-primary-400 text-base">
                          {entry.avgScore}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
