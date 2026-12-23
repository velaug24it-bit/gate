import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { User, Mail, Lock, Phone, Building, Eye, EyeOff, ArrowRight, GraduationCap, Shield, BookOpen } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('student');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    college: '', year: '3', department: 'CSE', specialization: 'DBMS',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { toast } = useNotification();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedName = form.name.trim();
    const cleanedEmail = form.email.trim().toLowerCase();
    const cleanedPhone = form.phone.trim();

    if (!cleanedName || !cleanedEmail || !form.password) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (cleanedPhone && !/^[0-9]{10}$/.test(cleanedPhone)) {
      toast.error('Phone number must be a valid 10-digit number');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const userData = await register({
        name: cleanedName,
        email: cleanedEmail,
        ...(cleanedPhone ? { phone: cleanedPhone } : {}),
        password: form.password,
        college: form.college.trim() || undefined,
        year: role === 'student' ? (form.year ? parseInt(form.year) : undefined) : undefined,
        department: form.department.trim() || undefined,
        specialization: role === 'faculty' ? form.specialization : undefined,
        role: role,
      });
      toast.success(`Welcome to GATEPrep, ${userData.name}!`);
      if (userData.role === 'admin') navigate('/admin');
      else if (userData.role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">Create Account</h2>
      <p className="text-surface-500 mb-5">Join India's Premier GATE Preparation Platform</p>

      {/* Role Selection Tabs */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-2">Register As</label>
        <div className="grid grid-cols-3 gap-2 bg-surface-100 dark:bg-surface-800/80 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              role === 'student'
                ? 'bg-white dark:bg-surface-900 text-primary-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Student
          </button>

          <button
            type="button"
            onClick={() => setRole('faculty')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              role === 'faculty'
                ? 'bg-white dark:bg-surface-900 text-primary-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> Teacher
          </button>

          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              role === 'admin'
                ? 'bg-white dark:bg-surface-900 text-red-600 shadow-sm'
                : 'text-surface-500 hover:text-surface-900'
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> Admin
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
            {role === 'faculty' ? 'Teacher / Professor Full Name *' : 'Full Name *'}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="input pl-11"
              placeholder={role === 'faculty' ? 'Prof. Alex Sharma' : 'Rahul Kumar'}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Email Address *</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="input pl-11"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className="input pl-11"
              placeholder="10-digit mobile number"
            />
          </div>
        </div>

        {/* Dynamic Fields based on Role */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">
              {role === 'admin' ? 'Organization' : 'College / Institute'}
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <input
                name="college"
                type="text"
                value={form.college}
                onChange={handleChange}
                className="input pl-11"
                placeholder={role === 'admin' ? 'GATEPrep Admin HQ' : 'e.g. IIT Delhi / NIT Trichy'}
              />
            </div>
          </div>

          {role === 'student' ? (
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">College Year</label>
              <select name="year" value={form.year} onChange={handleChange} className="input">
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year / Dropper</option>
              </select>
            </div>
          ) : role === 'faculty' ? (
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Primary Subject Area</label>
              <select name="specialization" value={form.specialization} onChange={handleChange} className="input">
                <option value="DBMS">DBMS</option>
                <option value="OS">Operating Systems</option>
                <option value="Algorithms">Algorithms & DS</option>
                <option value="Networks">Computer Networks</option>
                <option value="Math">Eng & Discrete Math</option>
                <option value="TOC">Theory of Computation</option>
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Department</label>
              <input
                name="department"
                type="text"
                value={form.department}
                onChange={handleChange}
                className="input"
                placeholder="CSE / IT"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Password *</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              className="input pl-11 pr-11"
              placeholder="At least 6 characters"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Confirm Password *</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="input pl-11"
              placeholder="Confirm your password"
              required
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary btn-lg w-full">
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Register as {role === 'student' ? 'Student' : role === 'faculty' ? 'Teacher / Faculty' : 'Administrator'} <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-surface-500">
        Already have an account? <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
