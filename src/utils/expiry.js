import dayjs from './formatDate';
import { ITEM_STATUS, EXPIRY_THRESHOLDS } from './constants';

export function getExpiryStatus(expiryDate) {
  if (!expiryDate) return ITEM_STATUS.FRESH;

  const now = dayjs();
  const expiry = dayjs(expiryDate);
  const daysUntilExpiry = expiry.diff(now, 'day');

  if (daysUntilExpiry < 0) return ITEM_STATUS.EXPIRED;
  if (daysUntilExpiry <= EXPIRY_THRESHOLDS.EXPIRING_SOON_DAYS) return ITEM_STATUS.EXPIRING_SOON;
  return ITEM_STATUS.FRESH;
}

export function getDaysUntilExpiry(expiryDate) {
  if (!expiryDate) return null;
  const now = dayjs();
  const expiry = dayjs(expiryDate);
  return expiry.diff(now, 'day');
}

export function getExpiryLabel(expiryDate) {
  const days = getDaysUntilExpiry(expiryDate);

  if (days === null) return 'No expiry';
  if (days < 0) return `Expired ${Math.abs(days)}d ago`;
  if (days === 0) return 'Expires today';
  if (days === 1) return 'Expires tomorrow';
  return `${days} days left`;
}

export function getExpiryPercent(purchaseDate, expiryDate) {
  if (!purchaseDate || !expiryDate) return null;
  const purchase = dayjs(purchaseDate);
  const expiry = dayjs(expiryDate);
  const now = dayjs();

  const total = expiry.diff(purchase, 'day');
  const elapsed = now.diff(purchase, 'day');

  if (total <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
}
