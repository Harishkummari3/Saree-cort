const db = require('../models');
const { sequelize } = require('../models');

const reviewService = {
  async createReview(sareeId, userId, reviewData) {
    try {
      const review = await db.Review.create({
        sareeId,
        userId,
        rating: reviewData.rating,
        text: reviewData.text,
      });

      // Update saree average rating
      const avgRating = await db.Review.findAll({
        where: { sareeId },
        attributes: [
          [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'reviewCount'],
        ],
      });

      if (avgRating && avgRating[0]) {
        const saree = await db.Saree.findByPk(sareeId);
        await saree.update({
          averageRating: avgRating[0].dataValues.averageRating,
          reviewCount: avgRating[0].dataValues.reviewCount,
        });
      }

      return review;
    } catch (error) {
      throw error;
    }
  },

  async getReviewsBySareeId(sareeId) {
    try {
      const reviews = await db.Review.findAll({
        where: { sareeId },
        include: {
          model: db.User,
          attributes: ['firstName', 'lastName', 'email'],
        },
        order: [['createdAt', 'DESC']],
      });

      return reviews;
    } catch (error) {
      throw error;
    }
  },

  async deleteReview(reviewId, sareeId) {
    try {
      const review = await db.Review.findByPk(reviewId);

      if (!review) {
        throw {
          status: 404,
          message: 'Review not found',
        };
      }

      await review.destroy();

      // Update saree rating
      const avgRating = await db.Review.findAll({
        where: { sareeId },
        attributes: [
          [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'reviewCount'],
        ],
      });

      if (avgRating && avgRating[0]) {
        const saree = await db.Saree.findByPk(sareeId);
        await saree.update({
          averageRating: avgRating[0].dataValues.averageRating || 0,
          reviewCount: avgRating[0].dataValues.reviewCount || 0,
        });
      }

      return { message: 'Review deleted successfully' };
    } catch (error) {
      throw error;
    }
  },
};

module.exports = reviewService;
