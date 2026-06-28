import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  FiSearch,
  FiGrid,
  FiList,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPackage,
} from 'react-icons/fi';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import { SkeletonGrid } from '../../components/ui/Skeleton';
import ItemCard from '../../components/pantry/ItemCard';
import Pagination from '../../components/pantry/Pagination';
import { itemService } from '../../services/itemService';
import { useDebounce } from '../../hooks/useDebounce';
import { CATEGORIES } from '../../utils/constants';
import { formatDate } from '../../utils/formatDate';
import { getExpiryStatus, getExpiryLabel } from '../../utils/expiry';
import { cn } from '../../utils/helpers';

const ITEMS_PER_PAGE = 9;

const statusVariant = {
  fresh: 'success',
  'expiring-soon': 'warning',
  expired: 'danger',
};

const sortOptions = [
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'expiry-asc', label: 'Expiry (Soonest)' },
  { value: 'expiry-desc', label: 'Expiry (Latest)' },
  { value: 'dateAdded-desc', label: 'Recently Added' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'fresh', label: 'Fresh' },
  { value: 'expiring-soon', label: 'Expiring Soon' },
  { value: 'expired', label: 'Expired' },
];

const categoryOptions = [{ value: '', label: 'All Categories' }].concat(
  CATEGORIES.map((c) => ({ value: c, label: c }))
);

export default function PantryPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('expiry-asc');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const [sortField, sortOrder] = useMemo(() => sortBy.split('-'), [sortBy]);

  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await itemService.getAll({
        search: debouncedSearch,
        category,
        status,
        sortBy: sortField,
        sortOrder,
        page,
        limit: ITEMS_PER_PAGE,
      });
      setItems(data.items);
      setTotal(data.total);
    } catch (err) {
      toast.error('Failed to load items');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, category, status, sortField, sortOrder, page]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, status, sortBy]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await itemService.delete(deleteTarget.id);
      toast.success(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);
      loadItems();
    } catch (err) {
      toast.error('Failed to delete item');
    } finally {
      setDeleting(false);
    }
  };

  const hasActiveFilters = search || category || status;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Pantry
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {total} {total === 1 ? 'item' : 'items'} in your pantry
          </p>
        </div>
        <Button icon={FiPlus} onClick={() => navigate('/items/new')}>
          Add Item
        </Button>
      </div>

      {/* Filters bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by name or category..."
              icon={FiSearch}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex gap-3">
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={categoryOptions}
              className="min-w-[140px]"
            />
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={statusOptions}
              className="min-w-[140px]"
            />
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={sortOptions}
              className="min-w-[160px]"
            />
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-700">
            <button
              onClick={() => setView('grid')}
              className={cn(
                'p-2 rounded-lg transition-colors',
                view === 'grid'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              )}
              aria-label="Grid view"
            >
              <FiGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                'p-2 rounded-lg transition-colors',
                view === 'list'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              )}
              aria-label="List view"
            >
              <FiList className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        view === 'grid' ? (
          <SkeletonGrid count={6} />
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-slate-100 dark:bg-slate-700 animate-pulse" />
            ))}
          </div>
        )
      ) : items.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <EmptyState
            icon={FiPackage}
            title={hasActiveFilters ? 'No items found' : 'No items yet'}
            description={
              hasActiveFilters
                ? 'Try adjusting your filters or search query.'
                : 'Add your first pantry item to get started.'
            }
            actionLabel="Add Item"
            onAction={() => navigate('/items/new')}
          />
        </div>
      ) : view === 'grid' ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {items.map((item, i) => (
            <ItemCard
              key={item.id}
              item={item}
              index={i}
              onEdit={(it) => navigate(`/items/${it.id}/edit`)}
              onDelete={(it) => setDeleteTarget(it)}
            />
          ))}
        </motion.div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3">
                    Item
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3 hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">
                    Quantity
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3">
                    Expiry
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3">
                    Status
                  </th>
                  <th className="text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-6 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {items.map((item, i) => {
                  const itemStatus = getExpiryStatus(item.expiryDate);
                  return (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.03 }}
                      className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                            <FiPackage className="w-4 h-4 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 md:hidden">
                              {item.category} · {item.quantity} {item.unit}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {item.quantity} {item.unit}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-slate-700 dark:text-slate-300">
                            {formatDate(item.expiryDate)}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {getExpiryLabel(item.expiryDate)}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={statusVariant[itemStatus]} dot className="capitalize">
                          {itemStatus.replace('-', ' ')}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => navigate(`/items/${item.id}/edit`)}
                            className="p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                            aria-label="Edit"
                          >
                            <FiEdit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(item)}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            aria-label="Delete"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!loading && items.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Delete confirmation */}
      <ConfirmationDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete item?"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
      />
    </div>
  );
}
