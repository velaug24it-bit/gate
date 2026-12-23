import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { notificationService } from '../../services';
import {
  GraduationCap, Search, Bell, Sun, Moon, Menu, LogOut, User,
  ChevronDown, Check
} from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { getInitials } from '../../utils/helpers';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifLoading, setNotifLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  const fetchNotifs = useCallback(async () => {
    if (!user) return;
    setNotifLoading(true);
    try {
      const res = await notificationService.getAll();
      const list = res.data?.data || [];
      setNotifications(list);
      setUnreadCount(
        typeof res.data?.unreadCount === 'number'
          ? res.data.unreadCount
          : list.filter(n => !n.isRead).length
      );
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    } finally {
      setNotifLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 15000);
    const handleSync = () => fetchNotifs();
    window.addEventListener('gateprep:notifications-updated', handleSync);
    return () => {
      clearInterval(interval);
      window.removeEventListener('gateprep:notifications-updated', handleSync);
    };
  }, [fetchNotifs]);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleNotif = () => {
    const nextOpen = !notifOpen;
    setNotifOpen(nextOpen);
    setProfileOpen(false);
    if (nextOpen) {
      fetchNotifs();
    }
  };

  const handleMarkAsRead = async (notification) => {
    const { _id: id, link, isRead } = notification;
    if (!isRead) {
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
      try {
        await notificationService.markRead(id);
        window.dispatchEvent(new Event('gateprep:notifications-updated'));
      } catch (err) {
        console.error(err);
      }
    }
    if (link) {
      setNotifOpen(false);
      navigate(link);
    }
  };

  const handleMarkAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
    try {
      await notificationService.markAllRead();
      window.dispatchEvent(new Event('gateprep:notifications-updated'));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('test') || q.includes('mock')) navigate('/tests');
    else if (q.includes('practice') || q.includes('question')) navigate('/practice');
    else navigate('/subjects');
    setSearchQuery('');
  };

  return (
    <header className="fixed top-0 inset-x-0 h-16 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200 dark:border-surface-800 z-40">
      <div className="h-full flex items-center justify-between px-4 lg:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">GATEPrep</span>
          </Link>
        </div>

        {/* Search - Desktop */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects, practice, mock tests..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-800 text-sm text-surface-900 dark:text-surface-100 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            />
          </div>
        </form>

        {/* Right */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer"
            title="Toggle Dark / Light Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Interactive Notifications Bell & Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={handleToggleNotif}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative p-2 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-md pointer-events-none">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] card shadow-2xl py-3 border border-surface-200 dark:border-surface-800 animate-scale-in z-50">
                <div className="flex items-center justify-between px-4 pb-2.5 border-b border-surface-100 dark:border-surface-800">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-surface-900 dark:text-white">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="badge bg-primary-500/10 text-primary-600 text-[10px] font-bold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>

                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="text-[11px] text-primary-600 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Mark all read
                    </button>
                  )}
                </div>

                {/* Notifications List */}
                <div className="max-h-80 overflow-y-auto divide-y divide-surface-100 dark:divide-surface-800/60">
                  {notifLoading && notifications.length === 0 ? (
                    <div className="p-6 text-center text-surface-400 text-xs">Loading notifications...</div>
                  ) : notifications.length === 0 ? (
                    <div className="p-6 text-center text-surface-400 text-xs">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p>No notifications yet</p>
                    </div>
                  ) : (
                    notifications.slice(0, 6).map((n) => {
                      const isTest = n.type === 'test';
                      const isReminder = n.type === 'reminder' || n.title?.includes('⏰') || n.title?.includes('Deadline');

                      return (
                        <button
                          key={n._id}
                          type="button"
                          onClick={() => handleMarkAsRead(n)}
                          className={`w-full text-left p-3.5 hover:bg-surface-50 dark:hover:bg-surface-800/50 cursor-pointer transition-colors flex items-start gap-3 ${
                            !n.isRead ? 'bg-primary-50/40 dark:bg-primary-950/20' : ''
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs ${
                            isTest ? 'bg-amber-500/10 text-amber-600' :
                            isReminder ? 'bg-red-500/10 text-red-600' :
                            'bg-primary-500/10 text-primary-600'
                          }`}>
                            {isTest ? '📝' : isReminder ? '⏰' : '📚'}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <h4 className={`text-xs truncate ${!n.isRead ? 'font-bold text-surface-900 dark:text-white' : 'font-medium text-surface-700 dark:text-surface-300'}`}>
                                {n.title}
                              </h4>
                              {!n.isRead && (
                                <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-surface-500 line-clamp-2 leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="pt-2 px-3 border-t border-surface-100 dark:border-surface-800 text-center">
                  <Link
                    to="/notifications"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-primary-600 font-bold hover:underline block py-1"
                  >
                    View All Notifications →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                {getInitials(user?.name)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-surface-900 dark:text-surface-100 leading-tight">{user?.name}</p>
                <p className="text-[10px] text-surface-500 capitalize">{user?.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-surface-400 hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 card shadow-xl py-2 animate-scale-in">
                <div className="px-4 py-2 border-b border-surface-100 dark:border-surface-800">
                  <p className="text-sm font-medium text-surface-900 dark:text-surface-100">{user?.name}</p>
                  <p className="text-xs text-surface-500">{user?.email}</p>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800"
                >
                  <User className="w-4 h-4" />
                  Profile
                </Link>
                {(user?.role === 'faculty' || user?.role === 'admin') && (
                  <Link
                    to="/faculty"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800"
                  >
                    <GraduationCap className="w-4 h-4" />
                    Faculty Panel
                  </Link>
                )}
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800"
                  >
                    <GraduationCap className="w-4 h-4" />
                    Admin Panel
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => { setProfileOpen(false); logout(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
