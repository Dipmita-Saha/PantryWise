import { memo } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { cn } from '../../utils/helpers';

const Pagination = memo(function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-lg transition-colors',
          'disabled:opacity-40 disabled:cursor-not-allowed',
          'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
        )}
        aria-label="Previous page"
      >
        <FiChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((page, i) =>
        page === '...' ? (
          <span key={`ellipsis-${i}`} className="px-2 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={cn(
              'flex items-center justify-center min-w-9 h-9 px-3 rounded-lg text-sm font-medium transition-colors',
              currentPage === page
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            )}
            aria-current={currentPage === page ? 'page' : undefined}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-lg transition-colors',
          'disabled:opacity-40 disabled:cursor-not-allowed',
          'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
        )}
        aria-label="Next page"
      >
        <FiChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
});

function getPageNumbers(current, total) {
  const delta = 1;
  const range = [];
  const rangeWithDots = [];

  for (
    let i = Math.max(2, current - delta);
    i <= Math.min(total - 1, current + delta);
    i++
  ) {
    range.push(i);
  }

  if (current - delta > 2) rangeWithDots.push(1, '...');
  else rangeWithDots.push(1);

  rangeWithDots.push(...range);

  if (current + delta < total - 1) rangeWithDots.push('...', total);
  else if (total > 1) rangeWithDots.push(total);

  return rangeWithDots;
}

export default Pagination;
