const db = require('../models');

const wishlistService = {
  async addToWishlist(userId, sareeId) {
    try {
      const existing = await db.Wishlist.findOne({
        where: { userId, sareeId },
      });

      if (existing) {
        throw {
          status: 409,
          message: 'Item already in wishlist',
        };
      }

      const wishlist = await db.Wishlist.create({
        userId,
        sareeId,
      });

      return wishlist;
    } catch (error) {
      throw error;
    }
  },

  async removeFromWishlist(userId, sareeId) {
    try {
      const wishlist = await db.Wishlist.findOne({
        where: { userId, sareeId },
      });

      if (!wishlist) {
        throw {
          status: 404,
          message: 'Item not in wishlist',
        };
      }

      await wishlist.destroy();

      return { message: 'Removed from wishlist' };
    } catch (error) {
      throw error;
    }
  },

  async getWishlistByUserId(userId) {
    try {
      const wishlist = await db.Wishlist.findAll({
        where: { userId },
        include: {
          model: db.Saree,
          attributes: [
            'id',
            'name',
            'price',
            'discount',
            'category',
            'color',
            'fabricType',
            'occasion',
            'stock',
            'images',
            'averageRating',
            'reviewCount',
          ],
        },
      });

      return wishlist.map((item) => item.Saree);
    } catch (error) {
      throw error;
    }
  },

  async clearWishlist(userId) {
    try {
      await db.Wishlist.destroy({
        where: { userId },
      });

      return { message: 'Wishlist cleared' };
    } catch (error) {
      throw error;
    }
  },
};

module.exports = wishlistService;
