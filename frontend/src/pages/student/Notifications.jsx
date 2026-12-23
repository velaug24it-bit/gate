import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { notificationService } from '../../services';
import { useNotification } from '../../context/NotificationContext';
import {
  Bell, CheckCheck, Info, AlertTriangle, Trophy, Calendar,
  CheckCircle, BookOpen, Clock, FileText, ArrowRight, ExternalLink
} from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const Notifications = () => {
  const navigate = useNavigate();
  const { toast } = useNotification();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchNotifs = async () => {
    try {
      const res = await notificationService.getAll();
      setNotifications(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      window.dispatchEvent(new Event('gateprep:notifications-updated'));
      toast.success('All notifications marked as read');
    } catch (err) {
      toast.error('Failed to update notifications');
    }
  };

  const handleMarkRead = async (id, link) => {
    try {
      await notificationService.markRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? ({ ...n, isRead: true }) : n));
      window.dispatchEvent(new Event('gateprep:notifications-updated'));
      if (link) navigate(link);
    } catch (err) {
      if (link) navigate(link);
    }
  };

  const getIcon = (n) => {
    if (n.type === 'test' || n.title?.includes('Test')) {
      return <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600">📝</div>;
    }
    if (n.type === 'reminder' || n.title?.includes('⏰') || n.title?.includes('Deadline') || n.title?.includes('Task')) {
      return <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600">⏰</div>;
    }
    if (n.title?.includes('📚') || n.type === 'info') {
      return <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600">📚</div>;
    }
    if (n.type === 'achievement') {
      return <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600">🏆</div>;
    }
    return <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-600">ℹ️</div>;
  };

  const filtered = notifications.filter(n => {
    if (filter === 'all') return true;
    if (filter === 'materials') return n.title?.includes('📚') || n.title?.includes('Material') || n.title?.includes('Handout');
    if (filter === 'tests') return n.type === 'test' || n.title?.includes('Test');
    if (filter === 'deadlines') return n.type === 'reminder' || n.title?.includes('⏰') || n.title?.includes('Task') || n.title?.includes('Deadline');
    return true;
  });

  return (
    <div className="page-container animate-fade-in max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-500" /> Notifications & Alerts
          </h1>
          <p className="text-surface-500 mt-1">
            Live updates on faculty study materials, newly published tests, and scheduled task deadlines
          </p>
        </div>

        {notifications.some(n => !n.isRead) && (
          <button onClick={handleMarkAllRead} className="btn-secondary btn-sm flex items-center gap-1.5 self-start sm:self-auto">
            <CheckCheck className="w-4 h-4" /> Mark all as read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All Updates ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('materials')}
          className={`btn-sm ${filter === 'materials' ? 'btn-primary' : 'btn-secondary'}`}
        >
          📚 Study Materials
        </button>
        <button
          onClick={() => setFilter('tests')}
          className={`btn-sm ${filter === 'tests' ? 'btn-primary' : 'btn-secondary'}`}
        >
          📝 Tests & Exams
        </button>
        <button
          onClick={() => setFilter('deadlines')}
          className={`btn-sm ${filter === 'deadlines' ? 'btn-primary' : 'btn-secondary'}`}
        >
          ⏰ Deadlines & Tasks
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl"></div>)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center text-surface-400">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">No notifications in this category.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((n) => (
            <div
              key={n._id}
              onClick={() => handleMarkRead(n._id, n.link)}
              className={`card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all cursor-pointer hover:shadow-md ${
                n.isRead
                  ? 'opacity-85'
                  : 'border-l-4 border-l-primary-500 bg-primary-50/20 dark:bg-primary-950/20'
              }`}
            >
              <div className="flex items-start gap-3.5 flex-1 min-w-0">
                {getIcon(n)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className={`text-sm ${!n.isRead ? 'font-bold text-surface-900 dark:text-white' : 'font-semibold text-surface-800 dark:text-surface-200'}`}>
                      {n.title}
                    </h3>
                    {!n.isRead && (
                      <span className="badge bg-primary-500 text-white text-[9px] font-extrabold px-1.5 py-0.5">NEW</span>
                    )}
                  </div>
                  <p className="text-xs text-surface-600 dark:text-surface-400 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-surface-400 mt-1.5 block">{formatDate(n.createdAt)}</span>
                </div>
              </div>

              {n.link && (
                <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                  <span className="text-xs text-primary-600 font-bold flex items-center gap-1 hover:underline">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
