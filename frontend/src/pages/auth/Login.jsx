import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight, GraduationCap, Shield, User } from 'lucide-react';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useNotification();
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'student') setForm({ email: 'student@gateprep.com', password: 'student123' });
    else if (role === 'faculty') setForm({ email: 'faculty@gateprep.com', password: 'faculty123' });
    else if (role === 'admin') setForm({ email: 'admin@gateprep.com', password: 'admin123' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">Welcome back</h2>
      <p className="text-surface-500 mb-5">Sign in to your GATEPrep portal</p>

      {/* Role Selection Tabs */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-2">Select Your Portal Role</label>
        <div className="grid grid-cols-3 gap-2 bg-surface-100 dark:bg-surface-800/80 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => handleRoleSelect('student')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedRole === 'student'
                ? 'bg-white dark:bg-surface-900 text-primary-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Student
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect('faculty')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedRole === 'faculty'
                ? 'bg-white dark:bg-surface-900 text-primary-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> Teacher
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect('admin')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedRole === 'admin'
                ? 'bg-white dark:bg-surface-900 text-red-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> Admin
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="input pl-11"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="input pl-11 pr-11"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary btn-lg w-full"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Sign In as {selectedRole === 'student' ? 'Student' : selectedRole === 'faculty' ? 'Teacher / Faculty' : 'Admin'} <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-surface-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 font-semibold hover:underline">Sign up</Link>
        </p>
      </div>

      {/* Quick Demo Autofill */}
      <div className="mt-6 p-4 rounded-2xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700/60">
        <p className="text-xs font-semibold text-surface-500 mb-2">⚡ Quick One-Click Demo Credentials:</p>
        <div className="space-y-1.5 text-xs text-surface-600 dark:text-surface-400">
          <button
            type="button"
            onClick={() => handleRoleSelect('student')}
            className="block text-left w-full hover:text-primary-600 transition-colors"
          >
            👨‍🎓 <b>Student:</b> student@gateprep.com / student123
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('faculty')}
            className="block text-left w-full hover:text-primary-600 transition-colors"
          >
            👨‍🏫 <b>Teacher (Faculty):</b> faculty@gateprep.com / faculty123
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('admin')}
            className="block text-left w-full hover:text-primary-600 transition-colors"
          >
            🔐 <b>Admin:</b> admin@gateprep.com / admin123
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
