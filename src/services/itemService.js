import api from './api';
import { dummyItems, getDummyItemById } from '../data/dummyItems';

const USE_DUMMY = true;

export const itemService = {
  async getAll(params = {}) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => {
          let items = [...dummyItems];

          if (params.search) {
            const q = params.search.toLowerCase();
            items = items.filter(
              (i) =>
                i.name.toLowerCase().includes(q) ||
                i.category.toLowerCase().includes(q)
            );
          }

          if (params.category) {
            items = items.filter((i) => i.category === params.category);
          }

          if (params.status === 'expired') {
            items = items.filter((i) => new Date(i.expiryDate) < new Date());
          }
          if (params.status === 'expiring-soon') {
            const threeDays = 3 * 24 * 60 * 60 * 1000;
            items = items.filter(
              (i) =>
                new Date(i.expiryDate) >= new Date() &&
                new Date(i.expiryDate) < new Date(Date.now() + threeDays)
            );
          }
          if (params.status === 'fresh') {
            const threeDays = 3 * 24 * 60 * 60 * 1000;
            items = items.filter(
              (i) => new Date(i.expiryDate) > new Date(Date.now() + threeDays)
            );
          }

          if (params.sortBy) {
            items.sort((a, b) => {
              if (params.sortBy === 'name') return a.name.localeCompare(b.name);
              if (params.sortBy === 'expiry') return new Date(a.expiryDate) - new Date(b.expiryDate);
              if (params.sortBy === 'category') return a.category.localeCompare(b.category);
              if (params.sortBy === 'dateAdded') return new Date(b.createdAt) - new Date(a.createdAt);
              return 0;
            });
          }

          if (params.sortOrder === 'desc') {
            items.reverse();
          }

          const page = params.page || 1;
          const limit = params.limit || 12;
          const start = (page - 1) * limit;
          const paginatedItems = items.slice(start, start + limit);

          resolve({
            items: paginatedItems,
            total: items.length,
            page,
            totalPages: Math.ceil(items.length / limit),
          });
        }, 400);
      });
    }
    const response = await api.get('/items', { params });
    return response.data;
  },

  async getById(id) {
    if (USE_DUMMY) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const item = getDummyItemById(id);
          if (item) resolve(item);
          else reject(new Error('Item not found'));
        }, 300);
      });
    }
    const response = await api.get(`/items/${id}`);
    return response.data;
  },

  async create(itemData) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ ...itemData, id: Date.now().toString() });
        }, 600);
      });
    }
    const response = await api.post('/items', itemData);
    return response.data;
  },

  async update(id, itemData) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ ...itemData, id });
        }, 600);
      });
    }
    const response = await api.put(`/items/${id}`, itemData);
    return response.data;
  },

  async delete(id) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true }), 400);
      });
    }
    const response = await api.delete(`/items/${id}`);
    return response.data;
  },
};
