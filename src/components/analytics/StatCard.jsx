import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const variantStyles = {
  default: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400' },
  emerald: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' },
  amber: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-600 dark:text-amber-400' },
  red: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400' },
  blue: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400' },
};

const StatCard = memo(function StatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  variant = 'default',
  index = 0,
}) {
  const styles = variantStyles[variant] || variantStyles.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        {Icon && (
          <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', styles.bg, styles.text)}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      {sublabel && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sublabel}</p>
      )}
    </motion.div>
  );
});

export default StatCard;
