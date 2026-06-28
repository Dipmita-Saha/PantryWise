import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FiTrash2, FiCheckCircle, FiClock, FiAlertTriangle } from 'react-icons/fi';
import Select from '../../components/ui/Select';
import StatCard from '../../components/analytics/StatCard';
import {
  MonthlyWasteChart,
  WasteByCategoryChart,
  ExpiryDistributionChart,
  InventoryGrowthChart,
} from '../../components/analytics/AnalyticsCharts';
import { SkeletonLine } from '../../components/ui/Skeleton';
import { analyticsService } from '../../services/analyticsService';
import { CATEGORIES } from '../../utils/constants';

const dateRangeOptions = [
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 3 months' },
  { value: '6m', label: 'Last 6 months' },
  { value: '1y', label: 'Last year' },
];

const categoryOptions = [{ value: '', label: 'All Categories' }].concat(
  CATEGORIES.map((c) => ({ value: c, label: c }))
);

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [monthlyWaste, setMonthlyWaste] = useState([]);
  const [wasteByCategory, setWasteByCategory] = useState([]);
  const [expiryDistribution, setExpiryDistribution] = useState([]);
  const [inventoryGrowth, setInventoryGrowth] = useState([]);
  const [dateRange, setDateRange] = useState('6m');
  const [category, setCategory] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [s, mw, wc, ed, ig] = await Promise.all([
          analyticsService.getSummary(),
          analyticsService.getMonthlyWaste(),
          analyticsService.getWasteByCategory(),
          analyticsService.getExpiryDistribution(),
          analyticsService.getInventoryGrowth(),
        ]);
        if (!active) return;
        setSummary(s);
        setMonthlyWaste(mw);
        setWasteByCategory(wc);
        setExpiryDistribution(ed);
        setInventoryGrowth(ig);
      } catch (err) {
        toast.error('Failed to load analytics');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [dateRange, category]);

  const stats = [
    { label: 'Total Waste', value: summary?.totalWaste ?? '—', sublabel: 'items wasted', icon: FiTrash2, variant: 'red' },
    { label: 'Items Saved', value: summary?.itemsSaved ?? '—', sublabel: 'rescued from waste', icon: FiCheckCircle, variant: 'emerald' },
    { label: 'Avg Shelf Life', value: summary?.averageShelfLife ?? '—', sublabel: 'days', icon: FiClock, variant: 'blue' },
    { label: 'Top Waste Category', value: summary?.highestWasteCategory ?? '—', sublabel: 'most wasted', icon: FiAlertTriangle, variant: 'amber' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header + Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track your food waste and savings
          </p>
        </div>
        <div className="flex gap-3">
          <Select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            options={dateRangeOptions}
            className="min-w-[150px]"
          />
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categoryOptions}
            className="min-w-[160px]"
          />
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <SkeletonLine width="w-24" />
                <SkeletonLine width="w-16" className="mt-4 h-8" />
              </div>
            ))
          : stats.map((stat, i) => (
              <StatCard key={stat.label} index={i} {...stat} />
            ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 h-[380px]">
              <SkeletonLine width="w-40" />
              <SkeletonLine width="w-60" className="mt-2" />
            </div>
          ))
        ) : (
          <>
            <MonthlyWasteChart data={monthlyWaste} index={0} />
            <WasteByCategoryChart data={wasteByCategory} index={1} />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 h-[380px]">
              <SkeletonLine width="w-40" />
              <SkeletonLine width="w-60" className="mt-2" />
            </div>
          ))
        ) : (
          <>
            <ExpiryDistributionChart data={expiryDistribution} index={0} />
            <InventoryGrowthChart data={inventoryGrowth} index={1} />
          </>
        )}
      </div>
    </div>
  );
}
