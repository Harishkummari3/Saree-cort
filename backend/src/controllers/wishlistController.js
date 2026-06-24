const wishlistService = require('../services/wishlistService');

const wishlistController = {
  async addToWishlist(req, res, next) {
    try {
      const wishlist = await wishlistService.addToWishlist(
        req.user.id,
        req.body.sareeId
      );
      res.status(201).json({
        message: 'Added to wishlist',
        wishlist,
      });
    } catch (error) {
      next(error);
    }
  },

  async removeFromWishlist(req, res, next) {
    try {
      const result = await wishlistService.removeFromWishlist(
        req.user.id,
        req.params.sareeId
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  async getWishlist(req, res, next) {
    try {
      const wishlist = await wishlistService.getWishlistByUserId(req.user.id);
      res.status(200).json(wishlist);
    } catch (error) {
      next(error);
    }
  },

  async clearWishlist(req, res, next) {
    try {
      const result = await wishlistService.clearWishlist(req.user.id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

module.exports = wishlistController;
