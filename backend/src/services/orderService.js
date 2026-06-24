const db = require('../models');

const orderService = {
  async createOrder(userId, orderData) {
    try {
      const order = await db.Order.create({
        userId,
        items: orderData.items,
        totalAmount: orderData.totalAmount,
        paymentMethod: orderData.paymentMethod,
        shippingAddress: orderData.shippingAddress,
        status: 'pending',
        paymentStatus: 'pending',
      });

      // Update stock
      for (const item of orderData.items) {
        const saree = await db.Saree.findByPk(item.id);
        if (saree) {
          await saree.update({
            stock: saree.stock - item.quantity,
          });
        }
      }

      return order;
    } catch (error) {
      throw error;
    }
  },

  async getOrdersByUserId(userId) {
    try {
      const orders = await db.Order.findAll({
        where: { userId },
        order: [['createdAt', 'DESC']],
      });

      return orders;
    } catch (error) {
      throw error;
    }
  },

  async getOrderById(orderId) {
    try {
      const order = await db.Order.findByPk(orderId);

      if (!order) {
        throw {
          status: 404,
          message: 'Order not found',
        };
      }

      return order;
    } catch (error) {
      throw error;
    }
  },

  async updateOrderStatus(orderId, status) {
    try {
      const order = await db.Order.findByPk(orderId);

      if (!order) {
        throw {
          status: 404,
          message: 'Order not found',
        };
      }

      await order.update({ status });

      return order;
    } catch (error) {
      throw error;
    }
  },

  async cancelOrder(orderId) {
    try {
      const order = await db.Order.findByPk(orderId);

      if (!order) {
        throw {
          status: 404,
          message: 'Order not found',
        };
      }

      if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
        throw {
          status: 400,
          message: 'Cannot cancel this order',
        };
      }

      // Restore stock
      for (const item of order.items) {
        const saree = await db.Saree.findByPk(item.id);
        if (saree) {
          await saree.update({
            stock: saree.stock + item.quantity,
          });
        }
      }

      await order.update({ status: 'cancelled' });

      return order;
    } catch (error) {
      throw error;
    }
  },

  async getAllOrders(limit = 20, offset = 0) {
    try {
      const orders = await db.Order.findAll({
        limit,
        offset,
        order: [['createdAt', 'DESC']],
        include: db.User,
      });

      return orders;
    } catch (error) {
      throw error;
    }
  },
};

module.exports = orderService;
