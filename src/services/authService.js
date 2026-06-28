import api from './api';
import { dummyUser } from '../data/dummyDashboard';

const USE_DUMMY = true;

export const authService = {
  async login(credentials) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            user: dummyUser,
            token: 'dummy-jwt-token-12345',
          });
        }, 800);
      });
    }
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  async register(userData) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            user: { ...dummyUser, ...userData },
            token: 'dummy-jwt-token-12345',
          });
        }, 800);
      });
    }
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  async getProfile() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyUser), 300);
      });
    }
    const response = await api.get('/auth/profile');
    return response.data;
  },

  logout() {
    if (USE_DUMMY) {
      return Promise.resolve();
    }
    return api.post('/auth/logout');
  },
};
