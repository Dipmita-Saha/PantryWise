import dayjs from '../utils/formatDate';

export const dummyUser = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: null,
  createdAt: '2024-01-15T10:00:00Z',
  stats: {
    totalItems: 47,
    itemsSaved: 12,
    totalWaste: 5,
    streakDays: 15,
  },
};

export const dummySummaryCards = {
  totalItems: 47,
  expiringSoon: 8,
  expiredItems: 3,
  categories: 11,
};

export const dummyRecentItems = [
  {
    id: '1',
    name: 'Whole Milk',
    quantity: 2,
    unit: 'liters',
    category: 'Dairy',
    purchaseDate: dayjs().subtract(5, 'day').toISOString(),
    expiryDate: dayjs().add(2, 'day').toISOString(),
    notes: 'Organic whole milk',
  },
  {
    id: '2',
    name: 'Chicken Breast',
    quantity: 1,
    unit: 'kg',
    category: 'Meat',
    purchaseDate: dayjs().subtract(2, 'day').toISOString(),
    expiryDate: dayjs().add(1, 'day').toISOString(),
    notes: 'Free range',
  },
  {
    id: '3',
    name: 'Greek Yogurt',
    quantity: 6,
    unit: 'pieces',
    category: 'Dairy',
    purchaseDate: dayjs().subtract(4, 'day').toISOString(),
    expiryDate: dayjs().add(10, 'day').toISOString(),
    notes: '',
  },
  {
    id: '4',
    name: 'Bananas',
    quantity: 1,
    unit: 'bunch',
    category: 'Fruits',
    purchaseDate: dayjs().subtract(3, 'day').toISOString(),
    expiryDate: dayjs().subtract(1, 'day').toISOString(),
    notes: 'Getting ripe',
  },
  {
    id: '5',
    name: 'Sourdough Bread',
    quantity: 1,
    unit: 'loaf',
    category: 'Bakery',
    purchaseDate: dayjs().subtract(1, 'day').toISOString(),
    expiryDate: dayjs().add(4, 'day').toISOString(),
    notes: 'From the farmers market',
  },
];

export const dummyInventoryTrend = [
  { month: 'Jan', items: 32 },
  { month: 'Feb', items: 38 },
  { month: 'Mar', items: 35 },
  { month: 'Apr', items: 42 },
  { month: 'May', items: 47 },
  { month: 'Jun', items: 44 },
];

export const dummyCategoryDistribution = [
  { name: 'Dairy', value: 12, color: '#10b981' },
  { name: 'Fruits', value: 8, color: '#3b82f6' },
  { name: 'Vegetables', value: 7, color: '#8b5cf6' },
  { name: 'Meat', value: 5, color: '#ef4444' },
  { name: 'Bakery', value: 6, color: '#f59e0b' },
  { name: 'Beverages', value: 4, color: '#06b6d4' },
  { name: 'Frozen', value: 3, color: '#6366f1' },
  { name: 'Other', value: 2, color: '#64748b' },
];

export const dummyExpiryTimeline = [
  { range: 'Expired', count: 3, color: '#ef4444' },
  { range: 'Today', count: 1, color: '#f59e0b' },
  { range: '1-3 days', count: 4, color: '#f59e0b' },
  { range: '4-7 days', count: 8, color: '#10b981' },
  { range: '1-2 weeks', count: 12, color: '#10b981' },
  { range: '2+ weeks', count: 19, color: '#10b981' },
];
