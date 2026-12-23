import { Outlet, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AuthLayout = () => {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-surface-950 dark:via-surface-900 dark:to-primary-950 flex items-center justify-center p-4">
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
          © 2024 GATEPrep. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
