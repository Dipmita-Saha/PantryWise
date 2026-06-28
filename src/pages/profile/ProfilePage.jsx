import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  FiPackage,
  FiCheckCircle,
  FiTrendingUp,
  FiSun,
  FiMoon,
  FiLogOut,
  FiMail,
  FiCalendar,
} from 'react-icons/fi';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { userService } from '../../services/userService';
import { formatDate } from '../../utils/formatDate';
import { cn } from '../../utils/helpers';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    setSaving(true);
    try {
      const updated = await userService.updateProfile({ name });
      updateUser(updated);
      toast.success('Profile updated');
      setEditing(false);
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { label: 'Total Items', value: user?.stats?.totalItems ?? 0, icon: FiPackage },
    { label: 'Items Saved', value: user?.stats?.itemsSaved ?? 0, icon: FiCheckCircle },
    { label: 'Streak', value: `${user?.stats?.streakDays ?? 0} days`, icon: FiTrendingUp },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Profile
        </h1>

        {/* User info card */}
        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <Avatar name={user?.name} src={user?.avatar} size="xl" />
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-3">
                  <Input
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave} loading={saving}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setEditing(false);
                        setName(user?.name || '');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {user?.name}
                    </h2>
                    <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
                      Edit
                    </Button>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <FiMail className="w-4 h-4" /> {user?.email}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <FiCalendar className="w-4 h-4" /> Joined{' '}
                      {formatDate(user?.createdAt)}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <Card padding="md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Settings */}
        <Card>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
            Preferences
          </h3>
          <div className="space-y-2">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <FiMoon className="w-5 h-5 text-slate-400" />
                ) : (
                  <FiSun className="w-5 h-5 text-slate-400" />
                )}
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {theme === 'dark' ? 'Dark mode' : 'Light mode'}
                </span>
              </div>
              <span className="text-sm text-slate-400 capitalize">{theme}</span>
            </button>

            <button
              onClick={() => {
                logout();
                navigate('/login');
                toast.success('Logged out successfully');
              }}
              className={cn(
                'flex items-center justify-between w-full p-3 rounded-xl transition-colors',
                'hover:bg-red-50 dark:hover:bg-red-900/20'
              )}
            >
              <div className="flex items-center gap-3">
                <FiLogOut className="w-5 h-5 text-red-500" />
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  Logout
                </span>
              </div>
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
