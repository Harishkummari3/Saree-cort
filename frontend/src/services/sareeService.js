import api from './api';

const sareeService = {
  getAllSarees: (params) => api.get('/sarees', { params }),
  getSareeById: (id) => api.get(`/sarees/${id}`),
  searchSarees: (query) => api.get('/sarees/search', { params: { q: query } }),
  filterSarees: (filters) => api.get('/sarees/filter', { params: filters }),
  addReview: (sareeId, reviewData) => 
    api.post(`/sarees/${sareeId}/reviews`, reviewData),
  getReviews: (sareeId) => api.get(`/sarees/${sareeId}/reviews`),
};

export default sareeService;
