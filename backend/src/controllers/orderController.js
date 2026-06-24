const orderService = require('../services/orderService');

const orderController = {
  async createOrder(req, res, next) {
    try {
      const order = await orderService.createOrder(req.user.id, req.body);
      res.status(201).json({
        message: 'Order created successfully',
        order,
      });
    } catch (error) {
      next(error);
    }
  },

  async getOrders(req, res, next) {
    try {
      const orders = await orderService.getOrdersByUserId(req.user.id);
      res.status(200).json(orders);
    } catch (error) {
      next(error);
    }
  },

  async getOrderById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);

      // Check if user owns the order
      if (order.userId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      res.status(200).json(order);
    } catch (error) {
      next(error);
    }
  },

  async cancelOrder(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);

      // Check if user owns the order
      if (order.userId !== req.user.id) {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const cancelledOrder = await orderService.cancelOrder(req.params.id);
      res.status(200).json({
        message: 'Order cancelled successfully',
        order: cancelledOrder,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = orderController;
