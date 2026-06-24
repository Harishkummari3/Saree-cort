const reviewService = require('../services/reviewService');

const reviewController = {
  async createReview(req, res, next) {
    try {
      const review = await reviewService.createReview(
        req.params.sareeId,
        req.user.id,
        req.body
      );
      res.status(201).json({
        message: 'Review created successfully',
        review,
      });
    } catch (error) {
      next(error);
    }
  },

  async getReviews(req, res, next) {
    try {
      const reviews = await reviewService.getReviewsBySareeId(req.params.sareeId);
      res.status(200).json(reviews);
    } catch (error) {
      next(error);
    }
  },

  async deleteReview(req, res, next) {
    try {
      const result = await reviewService.deleteReview(
        req.params.reviewId,
        req.params.sareeId
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

module.exports = reviewController;
