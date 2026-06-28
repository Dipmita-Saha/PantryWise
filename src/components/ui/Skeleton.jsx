import { cn } from '../../utils/helpers';
import { memo } from 'react';

export const SkeletonLine = memo(function SkeletonLine({
  className = '',
  width = 'w-full',
}) {
  return (
    <div
      className={cn(
        'h-4 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse',
        width,
        className
      )}
    />
  );
});

export const SkeletonCircle = memo(function SkeletonCircle({
  size = 'md',
  className = '',
}) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <div
      className={cn(
        'rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse',
        sizes[size],
        className
      )}
    />
  );
});

export const SkeletonCard = memo(function SkeletonCard({ className = '' }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6',
        className
      )}
    >
      <div className="flex items-start gap-4 mb-4">
        <SkeletonCircle size="md" />
        <div className="flex-1 space-y-2">
          <SkeletonLine width="w-3/4" />
          <SkeletonLine width="w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <SkeletonLine />
        <SkeletonLine width="w-5/6" />
      </div>
      <div className="flex gap-2 mt-4">
        <SkeletonLine width="w-20 h-6 rounded-full" />
        <SkeletonLine width="w-24 h-6 rounded-full" />
      </div>
    </div>
  );
});

export function SkeletonGrid({ count = 6, className = '' }) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
        className
      )}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5, className = '' }) {
  return (
    <div className={cn('space-y-4', className)}>
      <SkeletonLine width="w-full h-10" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <SkeletonCircle size="sm" />
          <SkeletonLine width="w-1/4" />
          <SkeletonLine width="w-1/3" />
          <SkeletonLine width="w-1/6" />
        </div>
      ))}
    </div>
  );
}
