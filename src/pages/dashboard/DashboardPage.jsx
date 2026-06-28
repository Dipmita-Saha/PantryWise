import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiPackage,
  FiClock,
  FiAlertCircle,
  FiGrid,
  FiPlus,
  FiBarChart2,
  FiArrowRight,
} from 'react-icons/fi';
import SummaryCard from '../../components/dashboard/SummaryCard';
import {
  InventoryTrendChart,
  CategoryDistributionChart,
  ExpiryTimelineChart,
} from '../../components/dashboard/DashboardCharts';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { SkeletonGrid, SkeletonLine } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import { dashboardService } from '../../services/dashboardService';
import { useAuth } from '../../context/AuthContext';
import { getCurrentDate } from '../../utils/formatDate';
import { getExpiryStatus, getExpiryLabel } from '../../utils/expiry';
import { cn } from '../../utils/helpers';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [recentItems, setRecentItems] = useState([]);
  const [inventoryTrend, setInventoryTrend] = useState([]);
  const [categoryDistribution, setCategoryDistribution] = useState([]);
  const [expiryTimeline, setExpiryTimeline] = useState([]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [s, r, t, c, e] = await Promise.all([
          dashboardService.getSummary(),
          dashboardService.getRecentItems(),
          dashboardService.getInventoryTrend(),
          dashboardService.getCategoryDistribution(),
          dashboardService.getExpiryTimeline(),
        ]);
        if (!active) return;
        setSummary(s);
        setRecentItems(r);
        setInventoryTrend(t);
        setCategoryDistribution(c);
        setExpiryTimeline(e);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const summaryCards = [
    { title: 'Total Items', value: summary?.totalItems, icon: FiPackage, variant: 'emerald' },
    { title: 'Expiring Soon', value: summary?.expiringSoon, icon: FiClock, variant: 'amber' },
    { title: 'Expired', value: summary?.expiredItems, icon: FiAlertCircle, variant: 'red' },
    { title: 'Categories', value: summary?.categories, icon: FiGrid, variant: 'default' },
  ];

  const quickActions = [
    { label: 'Add Item', icon: FiPlus, path: '/items/new' },
    { label: 'View Pantry', icon: FiPackage, path: '/items' },
    { label: 'Analytics', icon: FiBarChart2, path: '/analytics' },
  ];

  const statusVariant = {
    fresh: 'success',
    'expiring-soon': 'warning',
    expired: 'danger',
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
            {getCurrentDate()}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Hello, {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Here's what's happening in your pantry today.
          </p>
        </div>
        <Button
          icon={FiPlus}
          onClick={() => navigate('/items/new')}
        >
          Add Item
        </Button>
      </motion.div>

      {/* Summary Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <SkeletonLine width="w-24" />
              <SkeletonLine width="w-16" className="mt-4 h-8" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryCards.map((card, i) => (
            <SummaryCard key={card.title} index={i} {...card} />
          ))}
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <>
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 h-[360px]">
              <SkeletonLine width="w-40" />
              <SkeletonLine width="w-60" className="mt-2" />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 h-[360px]">
              <SkeletonLine width="w-40" />
              <SkeletonLine width="w-60" className="mt-2" />
            </div>
          </>
        ) : (
          <>
            <InventoryTrendChart data={inventoryTrend} index={0} />
            <CategoryDistributionChart data={categoryDistribution} index={1} />
          </>
        )}
      </div>

      {loading ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 h-[360px]">
          <SkeletonLine width="w-40" />
        </div>
      ) : (
        <ExpiryTimelineChart data={expiryTimeline} index={0} />
      )}

      {/* Recent Items + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Recent Items
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/items')}
            >
              View all
            </Button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <SkeletonLine width="w-10 h-10" className="rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <SkeletonLine width="w-1/3" />
                    <SkeletonLine width="w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentItems.length === 0 ? (
            <EmptyState
              icon={FiPackage}
              title="No items yet"
              description="Add your first pantry item to get started."
              actionLabel="Add Item"
              onAction={() => navigate('/items/new')}
            />
          ) : (
            <div className="space-y-1">
              {recentItems.map((item, i) => {
                const status = getExpiryStatus(item.expiryDate);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                        <FiPackage className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.category} · {getExpiryLabel(item.expiryDate)}
                        </p>
                      </div>
                    </div>
                    <Badge variant={statusVariant[status]} dot className="capitalize">
                      {status.replace('-', ' ')}
                    </Badge>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
        >
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-6">
            Quick Actions
          </h3>
          <div className="space-y-3">
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }}
                onClick={() => navigate(action.path)}
                className={cn(
                  'flex items-center justify-between w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700',
                  'hover:border-emerald-300 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10',
                  'transition-all duration-200 group'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <action.icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {action.label}
                  </span>
                </div>
                <FiArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
