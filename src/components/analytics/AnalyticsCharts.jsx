import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  Legend,
} from 'recharts';
import { cn } from '../../utils/helpers';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }),
};

const ChartCard = memo(function ChartCard({ title, subtitle, children, index = 0, className = '' }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        'bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6',
        className
      )}
    >
      <div className="mb-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
});

const tooltipStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.95)',
  border: 'none',
  borderRadius: '0.75rem',
  padding: '0.5rem 0.75rem',
  fontSize: '0.75rem',
  color: '#fff',
};
const tooltipItemStyle = { color: '#fff' };
const axisProps = { tick: { fontSize: 12, fill: '#94a3b8' }, axisLine: { stroke: '#e2e8f0' }, tickLine: false };
const gridProps = { strokeDasharray: '3 3', stroke: '#e2e8f0' };

export function MonthlyWasteChart({ data, index }) {
  return (
    <ChartCard title="Monthly Waste vs Saved" subtitle="Items wasted and saved over time" index={index}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid {...gridProps} className="dark:opacity-20" />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis {...axisProps} />
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} cursor={{ fill: 'rgba(148,163,184,0.1)' }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="saved" name="Saved" fill="#10b981" radius={[6, 6, 0, 0]} />
          <Bar dataKey="wasted" name="Wasted" fill="#ef4444" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function WasteByCategoryChart({ data, index }) {
  return (
    <ChartCard title="Waste by Category" subtitle="Which categories waste the most" index={index}>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} paddingAngle={2}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} />
          <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ExpiryDistributionChart({ data, index }) {
  return (
    <ChartCard title="Expiry Distribution" subtitle="How long items typically last" index={index}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid {...gridProps} className="dark:opacity-20" />
          <XAxis dataKey="range" {...axisProps} />
          <YAxis {...axisProps} />
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} cursor={{ fill: 'rgba(148,163,184,0.1)' }} />
          <Bar dataKey="count" name="Items" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function InventoryGrowthChart({ data, index }) {
  return (
    <ChartCard title="Inventory Growth" subtitle="Items added, consumed and wasted" index={index}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid {...gridProps} className="dark:opacity-20" />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis {...axisProps} />
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="added" name="Added" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="consumed" name="Consumed" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="wasted" name="Wasted" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
