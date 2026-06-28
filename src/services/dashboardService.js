import api from './api';
import {
  dummySummaryCards,
  dummyRecentItems,
  dummyInventoryTrend,
  dummyCategoryDistribution,
  dummyExpiryTimeline,
} from '../data/dummyDashboard';

const USE_DUMMY = true;

export const dashboardService = {
  async getSummary() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummySummaryCards), 300);
      });
    }
    const response = await api.get('/dashboard/summary');
    return response.data;
  },

  async getRecentItems() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyRecentItems), 400);
      });
    }
    const response = await api.get('/dashboard/recent-items');
    return response.data;
  },

  async getInventoryTrend() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyInventoryTrend), 300);
      });
    }
    const response = await api.get('/dashboard/inventory-trend');
    return response.data;
  },

  async getCategoryDistribution() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyCategoryDistribution), 300);
      });
    }
    const response = await api.get('/dashboard/category-distribution');
    return response.data;
  },

  async getExpiryTimeline() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyExpiryTimeline), 300);
      });
    }
    const response = await api.get('/dashboard/expiry-timeline');
    return response.data;
  },
};
