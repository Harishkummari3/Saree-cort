const express = require('express');
const adminController = require('../controllers/adminController');
const sareeController = require('../controllers/sareeController');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

// Use admin middleware for all routes
router.use(authMiddleware, adminMiddleware);

// Dashboard & Analytics
router.get('/stats', adminController.getDashboardStats);
router.get('/sales-report', adminController.getSalesReport);
router.get('/product-analytics', adminController.getProductAnalytics);

// Saree Management
router.post('/sarees', upload.array('images', 5), sareeController.createSaree);
router.put('/sarees/:id', upload.array('images', 5), sareeController.updateSaree);
router.delete('/sarees/:id', sareeController.deleteSaree);

// Order Management
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:orderId/status', adminController.updateOrderStatus);

// User Management
router.get('/users', adminController.getAllUsers);
router.put('/users/:userId/role', adminController.updateUserRole);
router.put('/users/:userId/deactivate', adminController.deactivateUser);

module.exports = router;
