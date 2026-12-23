import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { authService } from '../../services';
import { User, Mail, Phone, Building, Calendar, Trophy, Flame, Zap, Shield, KeyRound, Save } from 'lucide-react';
import { getInitials } from '../../utils/helpers';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { toast } = useNotification();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    college: user?.college || '',
    department: user?.department || 'CSE',
    year: user?.year || 4,
  });

  const [passData, setPassData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await authService.updateProfile(profileData);
      updateUser(res.data.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passData.newPassword !== passData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setSavingPass(true);
    try {
      await authService.changePassword({
        currentPassword: passData.currentPassword,
        newPassword: passData.newPassword,
      });
      toast.success('Password changed successfully!');
      setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="page-container animate-fade-in max-w-5xl space-y-8">
      {/* Profile Header */}
      <div className="card p-8 bg-gradient-to-r from-primary-600 to-purple-700 text-white relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-extrabold shadow-xl border border-white/30">
            {getInitials(user?.name)}
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              <span className="badge bg-white/20 text-white text-xs uppercase tracking-wider">{user?.role}</span>
            </div>
            <p className="text-white/80 text-sm mt-0.5">{user?.email}</p>
            <p className="text-white/70 text-xs mt-1">
              {user?.college || 'College not set'} · {user?.department || 'CSE'} (Year {user?.year || '4'})
            </p>

            {/* Quick Badges */}
            <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">
              <div className="flex items-center gap-1.5 text-xs bg-black/20 px-3 py-1 rounded-full">
                <Zap className="w-4 h-4 text-amber-300" />
                <span className="font-bold">{user?.xp || 0} XP</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-black/20 px-3 py-1 rounded-full">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="font-bold">{user?.streak || 0} Days Streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personal Details Form */}
        <div className="lg:col-span-2 card p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-white flex items-center gap-2">
              <User className="w-5 h-5 text-primary-500" /> Personal Information
            </h2>
            <p className="text-xs text-surface-500 mt-1">Update your personal and college details</p>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={profileData.phone}
                  onChange={e => setProfileData({ ...profileData, phone: e.target.value })}
                  className="input"
                  placeholder="10-digit mobile"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">College / University</label>
                <input
                  type="text"
                  value={profileData.college}
                  onChange={e => setProfileData({ ...profileData, college: e.target.value })}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Year</label>
                <select
                  value={profileData.year}
                  onChange={e => setProfileData({ ...profileData, year: parseInt(e.target.value) })}
                  className="input"
                >
                  <option value={1}>1st Year</option>
                  <option value={2}>2nd Year</option>
                  <option value={3}>3rd Year</option>
                  <option value={4}>4th Year</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={savingProfile} className="btn-primary btn-md">
                <Save className="w-4 h-4" /> {savingProfile ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>
        </div>

        {/* Change Password */}
        <div className="card p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-surface-900 dark:text-white flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-indigo-500" /> Security
            </h2>
            <p className="text-xs text-surface-500 mt-1">Change your login password</p>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Current Password</label>
              <input
                type="password"
                value={passData.currentPassword}
                onChange={e => setPassData({ ...passData, currentPassword: e.target.value })}
                className="input text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">New Password</label>
              <input
                type="password"
                value={passData.newPassword}
                onChange={e => setPassData({ ...passData, newPassword: e.target.value })}
                className="input text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1">Confirm New Password</label>
              <input
                type="password"
                value={passData.confirmPassword}
                onChange={e => setPassData({ ...passData, confirmPassword: e.target.value })}
                className="input text-sm"
                required
              />
            </div>

            <div className="pt-2">
              <button type="submit" disabled={savingPass} className="btn-secondary btn-md w-full">
                {savingPass ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
