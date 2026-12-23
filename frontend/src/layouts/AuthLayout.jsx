import { Outlet, Link } from 'react-router-dom';
import { GraduationCap, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AuthLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-surface-950 dark:via-surface-900 dark:to-primary-950 flex items-center justify-center p-4 relative">
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle Dark / Light Theme"
        title="Toggle Dark / Light Theme"
        className="fixed top-4 right-4 z-20 p-2.5 rounded-xl bg-white/80 dark:bg-surface-900/80 backdrop-blur-md border border-surface-200 dark:border-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 shadow-sm transition-colors"
      >
        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary-400/10 dark:bg-primary-500/5 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary-600/10 dark:bg-primary-600/5 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-8 group">
          <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold gradient-text">GATEPrep</h1>
            <p className="text-[10px] text-surface-500 tracking-widest uppercase -mt-0.5">Learn. Practice. Test.</p>
          </div>
        </Link>

        {/* Auth card */}
        <div className="card p-8 shadow-xl">
          <Outlet />
        </div>

        <p className="text-center text-sm text-surface-500 mt-6">
          © {new Date().getFullYear()} GATEPrep. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
