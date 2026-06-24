const express = require('express');
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/:sareeId/reviews', authMiddleware, reviewController.createReview);
router.get('/:sareeId/reviews', reviewController.getReviews);
router.delete('/:sareeId/reviews/:reviewId', authMiddleware, reviewController.deleteReview);

module.exports = router;
