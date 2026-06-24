import api from './api';

const adminService = {
  // Saree Management
  addSaree: (sareeData) => api.post('/admin/sarees', sareeData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  updateSaree: (id, sareeData) => api.put(`/admin/sarees/${id}`, sareeData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteSaree: (id) => api.delete(`/admin/sarees/${id}`),
  manageSareeInventory: (id, stock) => 
    api.put(`/admin/sarees/${id}/inventory`, { stock }),

  // Order Management
  getAllOrders: (params) => api.get('/admin/orders', { params }),
  getOrderDetails: (id) => api.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) => 
    api.put(`/admin/orders/${id}/status`, { status }),

  // User Management
  getAllUsers: (params) => api.get('/admin/users', { params }),
  getUserDetails: (id) => api.get(`/admin/users/${id}`),
  updateUserRole: (id, role) => 
    api.put(`/admin/users/${id}/role`, { role }),
  deactivateUser: (id) => api.put(`/admin/users/${id}/deactivate`),

  // Analytics
  getDashboardStats: () => api.get('/admin/stats'),
  getSalesReport: (params) => api.get('/admin/sales-report', { params }),
  getProductAnalytics: () => api.get('/admin/product-analytics'),
};

export default adminService;
