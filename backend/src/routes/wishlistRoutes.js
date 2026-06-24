const express = require('express');
const wishlistController = require('../controllers/wishlistController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, wishlistController.addToWishlist);
router.get('/', authMiddleware, wishlistController.getWishlist);
router.delete('/:sareeId', authMiddleware, wishlistController.removeFromWishlist);
router.delete('/', authMiddleware, wishlistController.clearWishlist);

module.exports = router;
