const adminService = require('../services/adminService');
const orderService = require('../services/orderService');

const adminController = {
  async getDashboardStats(req, res, next) {
    try {
      const stats = await adminService.getDashboardStats();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  },

  async getSalesReport(req, res, next) {
    try {
      const report = await adminService.getSalesReport(
        req.query.startDate,
        req.query.endDate
      );
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  },

  async getProductAnalytics(req, res, next) {
    try {
      const analytics = await adminService.getProductAnalytics();
      res.status(200).json(analytics);
    } catch (error) {
      next(error);
    }
  },

  async getAllUsers(req, res, next) {
    try {
      const users = await adminService.getAllUsers(
        req.query.limit,
        req.query.offset
      );
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  async updateUserRole(req, res, next) {
    try {
      const user = await adminService.updateUserRole(
        req.params.userId,
        req.body.role
      );
      res.status(200).json({
        message: 'User role updated',
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  async deactivateUser(req, res, next) {
    try {
      const result = await adminService.deactivateUser(req.params.userId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  async getAllOrders(req, res, next) {
    try {
      const orders = await orderService.getAllOrders(
        req.query.limit,
        req.query.offset
      );
      res.status(200).json(orders);
    } catch (error) {
      next(error);
    }
  },

  async updateOrderStatus(req, res, next) {
    try {
      const order = await orderService.updateOrderStatus(
        req.params.orderId,
        req.body.status
      );
      res.status(200).json({
        message: 'Order status updated',
        order,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = adminController;
