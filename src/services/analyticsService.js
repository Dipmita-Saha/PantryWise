import api from './api';
import {
  dummyAnalyticsSummary,
  dummyMonthlyWaste,
  dummyWasteByCategory,
  dummyExpiryDistribution,
  dummyInventoryGrowth,
} from '../data/dummyAnalytics';

const USE_DUMMY = true;

export const analyticsService = {
  async getSummary() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyAnalyticsSummary), 300);
      });
    }
    const response = await api.get('/analytics/summary');
    return response.data;
  },

  async getMonthlyWaste() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyMonthlyWaste), 300);
      });
    }
    const response = await api.get('/analytics/monthly-waste');
    return response.data;
  },

  async getWasteByCategory() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyWasteByCategory), 300);
      });
    }
    const response = await api.get('/analytics/waste-by-category');
    return response.data;
  },

  async getExpiryDistribution() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyExpiryDistribution), 300);
      });
    }
    const response = await api.get('/analytics/expiry-distribution');
    return response.data;
  },

  async getInventoryGrowth() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyInventoryGrowth), 300);
      });
    }
    const response = await api.get('/analytics/inventory-growth');
    return response.data;
  },
};
