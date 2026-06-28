import api from './api';
import { dummyUser } from '../data/dummyDashboard';

const USE_DUMMY = true;

export const userService = {
  async getProfile() {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(dummyUser), 300);
      });
    }
    const response = await api.get('/users/profile');
    return response.data;
  },

  async updateProfile(data) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ ...dummyUser, ...data }), 600);
      });
    }
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  async changePassword(data) {
    if (USE_DUMMY) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true }), 600);
      });
    }
    const response = await api.put('/users/password', data);
    return response.data;
  },
};
