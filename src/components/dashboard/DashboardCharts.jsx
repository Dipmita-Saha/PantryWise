import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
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
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08 },
  }),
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
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {subtitle}
          </p>
        )}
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

const axisProps = {
  tick: { fontSize: 12, fill: '#94a3b8' },
  axisLine: { stroke: '#e2e8f0' },
  tickLine: false,
};

const gridProps = {
  strokeDasharray: '3 3',
  stroke: '#e2e8f0',
};

export function InventoryTrendChart({ data, index }) {
  return (
    <ChartCard title="Inventory Trend" subtitle="Items over the last 6 months" index={index}>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorItems" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid {...gridProps} className="dark:opacity-20" />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis {...axisProps} />
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} />
          <Area
            type="monotone"
            dataKey="items"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#colorItems)"
            dot={{ fill: '#10b981', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function CategoryDistributionChart({ data, index }) {
  return (
    <ChartCard title="Category Distribution" subtitle="Items by category" index={index}>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ExpiryTimelineChart({ data, index }) {
  return (
    <ChartCard title="Expiry Timeline" subtitle="Items by expiry window" index={index}>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid {...gridProps} className="dark:opacity-20" />
          <XAxis dataKey="range" {...axisProps} />
          <YAxis {...axisProps} />
          <RTooltip contentStyle={tooltipStyle} itemStyle={tooltipItemStyle} cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }} />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.range} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export { ChartCard };
