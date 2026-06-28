import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  FiPackage,
  FiEdit2,
  FiTrash2,
} from 'react-icons/fi';
import Badge from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { getExpiryStatus, getExpiryLabel } from '../../utils/expiry';
import { cn } from '../../utils/helpers';

const statusVariant = {
  fresh: 'success',
  'expiring-soon': 'warning',
  expired: 'danger',
};

const ItemCard = memo(function ItemCard({ item, index = 0, onEdit, onDelete }) {
  const status = getExpiryStatus(item.expiryDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
            <FiPackage className="w-5 h-5 text-slate-400" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900 dark:text-white truncate">
              {item.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {item.quantity} {item.unit}
            </p>
          </div>
        </div>
        <Badge variant={statusVariant[status]} dot className="capitalize">
          {status.replace('-', ' ')}
        </Badge>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-slate-500 dark:text-slate-400">Category</span>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {item.category}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500 dark:text-slate-400">Expires</span>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {formatDate(item.expiryDate)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500 dark:text-slate-400">Remaining</span>
          <span
            className={cn(
              'font-medium',
              status === 'expired'
                ? 'text-red-600 dark:text-red-400'
                : status === 'expiring-soon'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-emerald-600 dark:text-emerald-400'
            )}
          >
            {getExpiryLabel(item.expiryDate)}
          </span>
        </div>
      </div>

      {item.notes && (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
          {item.notes}
        </p>
      )}

      <div className="flex gap-2 mt-5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(item)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <FiEdit2 className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => onDelete(item)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <FiTrash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </motion.div>
  );
});

export default ItemCard;
