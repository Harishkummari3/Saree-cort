import api from './api';

const wishlistService = {
  getWishlist: () => api.get('/wishlist'),
  addToWishlist: (sareeId) => api.post('/wishlist', { sareeId }),
  removeFromWishlist: (sareeId) => api.delete(`/wishlist/${sareeId}`),
};

export default wishlistService;
