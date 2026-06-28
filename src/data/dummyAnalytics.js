export const dummyAnalyticsSummary = {
  totalWaste: 5,
  itemsSaved: 12,
  averageShelfLife: 8.5,
  highestWasteCategory: 'Dairy',
};

export const dummyMonthlyWaste = [
  { month: 'Jan', wasted: 3, saved: 8 },
  { month: 'Feb', wasted: 5, saved: 6 },
  { month: 'Mar', wasted: 2, saved: 10 },
  { month: 'Apr', wasted: 4, saved: 9 },
  { month: 'May', wasted: 1, saved: 12 },
  { month: 'Jun', wasted: 3, saved: 14 },
];

export const dummyWasteByCategory = [
  { name: 'Dairy', value: 8, color: '#10b981' },
  { name: 'Fruits', value: 6, color: '#3b82f6' },
  { name: 'Vegetables', value: 5, color: '#8b5cf6' },
  { name: 'Meat', value: 4, color: '#ef4444' },
  { name: 'Bakery', value: 3, color: '#f59e0b' },
  { name: 'Other', value: 2, color: '#64748b' },
];

export const dummyExpiryDistribution = [
  { range: '0-3 days', count: 5 },
  { range: '4-7 days', count: 8 },
  { range: '1-2 weeks', count: 12 },
  { range: '2-4 weeks', count: 10 },
  { range: '1-3 months', count: 7 },
  { range: '3+ months', count: 5 },
];

export const dummyInventoryGrowth = [
  { month: 'Jan', added: 15, consumed: 10, wasted: 3 },
  { month: 'Feb', added: 20, consumed: 14, wasted: 5 },
  { month: 'Mar', added: 18, consumed: 15, wasted: 2 },
  { month: 'Apr', added: 22, consumed: 16, wasted: 4 },
  { month: 'May', added: 25, consumed: 18, wasted: 1 },
  { month: 'Jun', added: 20, consumed: 16, wasted: 3 },
];
