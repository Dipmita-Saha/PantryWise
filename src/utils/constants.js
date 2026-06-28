export const APP_NAME = 'PantryWise';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  ITEMS: '/items',
  ADD_ITEM: '/items/new',
  EDIT_ITEM: (id) => `/items/${id}/edit`,
  ANALYTICS: '/analytics',
  PROFILE: '/profile',
  NOT_FOUND: '/404',
};

export const CATEGORIES = [
  'Fruits',
  'Vegetables',
  'Dairy',
  'Meat',
  'Grains',
  'Beverages',
  'Snacks',
  'Condiments',
  'Frozen',
  'Bakery',
  'Canned',
  'Other',
];

export const ITEM_STATUS = {
  FRESH: 'fresh',
  EXPIRING_SOON: 'expiring-soon',
  EXPIRED: 'expired',
};

export const EXPIRY_THRESHOLDS = {
  EXPIRING_SOON_DAYS: 3,
  CRITICAL_DAYS: 1,
};

export const PAGINATION_LIMIT = 12;

export const ITEMS_PER_PAGE = 12;
