import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiHome,
  FiPackage,
  FiBarChart2,
  FiPlus,
  FiUser,
  FiSun,
  FiMoon,
  FiLogOut,
} from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/helpers';
import { ROUTES } from '../../utils/constants';
import Tooltip from '../ui/Tooltip';

const navItems = [
  { label: 'Dashboard', icon: FiHome, path: ROUTES.DASHBOARD },
  { label: 'Pantry', icon: FiPackage, path: ROUTES.ITEMS },
  { label: 'Analytics', icon: FiBarChart2, path: ROUTES.ANALYTICS },
  { label: 'Add Item', icon: FiPlus, path: ROUTES.ADD_ITEM },
  { label: 'Profile', icon: FiUser, path: ROUTES.PROFILE },
];

export default function Sidebar({ collapsed = false }) {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'fixed left-0 top-0 bottom-0 z-30 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center h-16 border-b border-slate-200 dark:border-slate-800 px-4',
        collapsed && 'justify-center'
      )}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          {!collapsed && (
            <span className="font-semibold text-slate-900 dark:text-white text-lg">
              PantryWise
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          collapsed ? (
            <Tooltip key={item.path} content={item.label} position="right">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-center w-10 h-10 rounded-xl transition-colors mx-auto',
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300'
                  )
                }
              >
                <item.icon className="w-5 h-5" />
              </NavLink>
            </Tooltip>
          ) : (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                )
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          )
        ))}
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <button
          onClick={toggleTheme}
          className={cn(
            'flex items-center gap-3 w-full rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400',
            'hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors',
            collapsed && 'justify-center'
          )}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          {!collapsed && <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>}
        </button>

        <button
          onClick={logout}
          className={cn(
            'flex items-center gap-3 w-full rounded-xl text-sm font-medium text-red-500 dark:text-red-400',
            'hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors',
            collapsed && 'justify-center'
          )}
          aria-label="Logout"
        >
          <FiLogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </motion.aside>
  );
}
