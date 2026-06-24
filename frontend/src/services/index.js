import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  changePassword: (data) => apiClient.put('/auth/change-password', data),
};

const sareeService = {
  getAllSarees: (params) => apiClient.get('/sarees', { params }),
  getSareeById: (id) => apiClient.get(`/sarees/${id}`),
  searchSarees: (query) => apiClient.get('/sarees/search', { params: { q: query } }),
  filterSarees: (filters) => apiClient.get('/sarees/filter', { params: filters }),
  createSaree: (data, files) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    if (files) {
      files.forEach((file) => {
        formData.append('images', file);
      });
    }
    return apiClient.post('/admin/sarees', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  updateSaree: (id, data, files) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    if (files) {
      files.forEach((file) => {
        formData.append('images', file);
      });
    }
    return apiClient.put(`/admin/sarees/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteSaree: (id) => apiClient.delete(`/admin/sarees/${id}`),
};

const orderService = {
  createOrder: (data) => apiClient.post('/orders', data),
  getOrders: () => apiClient.get('/orders'),
  getOrderById: (id) => apiClient.get(`/orders/${id}`),
  cancelOrder: (id) => apiClient.post(`/orders/${id}/cancel`),
};

const reviewService = {
  getReviews: (sareeId) => apiClient.get(`/sarees/${sareeId}/reviews`),
  addReview: (sareeId, data) => apiClient.post(`/sarees/${sareeId}/reviews`, data),
  deleteReview: (sareeId, reviewId) => apiClient.delete(`/sarees/${sareeId}/reviews/${reviewId}`),
};

const wishlistService = {
  getWishlist: () => apiClient.get('/wishlist'),
  addToWishlist: (sareeId) => apiClient.post('/wishlist', { sareeId }),
  removeFromWishlist: (sareeId) => apiClient.delete(`/wishlist/${sareeId}`),
  clearWishlist: () => apiClient.delete('/wishlist'),
};

const adminService = {
  getDashboardStats: () => apiClient.get('/admin/stats'),
  getSalesReport: (params) => apiClient.get('/admin/sales-report', { params }),
  getProductAnalytics: () => apiClient.get('/admin/product-analytics'),
  getAllUsers: (params) => apiClient.get('/admin/users', { params }),
  updateUserRole: (userId, role) => apiClient.put(`/admin/users/${userId}/role`, { role }),
  deactivateUser: (userId) => apiClient.put(`/admin/users/${userId}/deactivate`),
  getAllOrders: (params) => apiClient.get('/admin/orders', { params }),
  updateOrderStatus: (orderId, status) => apiClient.put(`/admin/orders/${orderId}/status`, { status }),
};

export {
  authService,
  sareeService,
  orderService,
  reviewService,
  wishlistService,
  adminService,
  apiClient,
};

export default {
  auth: authService,
  saree: sareeService,
  order: orderService,
  review: reviewService,
  wishlist: wishlistService,
  admin: adminService,
};
