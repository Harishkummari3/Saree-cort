const db = require('../models');
const { sequelize } = require('../models');

const adminService = {
  async getDashboardStats() {
    try {
      const totalUsers = await db.User.count();
      const totalOrders = await db.Order.count();
      const totalRevenue = await db.Order.findAll({
        attributes: [
          [sequelize.fn('SUM', sequelize.col('totalAmount')), 'total'],
        ],
      });
      const totalProducts = await db.Saree.count();

      return {
        totalUsers,
        totalOrders,
        totalRevenue: totalRevenue[0]?.dataValues?.total || 0,
        totalProducts,
      };
    } catch (error) {
      throw error;
    }
  },

  async getSalesReport(startDate, endDate) {
    try {
      const where = {};
      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt[db.Sequelize.Op.gte] = new Date(startDate);
        if (endDate) where.createdAt[db.Sequelize.Op.lte] = new Date(endDate);
      }

      const sales = await db.Order.findAll({
        where,
        attributes: [
          'id',
          'totalAmount',
          'status',
          'createdAt',
        ],
        include: {
          model: db.User,
          attributes: ['firstName', 'lastName', 'email'],
        },
        order: [['createdAt', 'DESC']],
      });

      return sales;
    } catch (error) {
      throw error;
    }
  },

  async getProductAnalytics() {
    try {
      const topProducts = await db.Saree.findAll({
        attributes: {
          include: [
            [sequelize.fn('COUNT', sequelize.col('Reviews.id')), 'reviewCount'],
            [sequelize.fn('AVG', sequelize.col('Reviews.rating')), 'avgRating'],
          ],
        },
        include: {
          model: db.Review,
          attributes: [],
          required: false,
        },
        group: ['Saree.id'],
        order: [[sequelize.fn('COUNT', sequelize.col('Reviews.id')), 'DESC']],
        limit: 10,
        subQuery: false,
      });

      return topProducts;
    } catch (error) {
      throw error;
    }
  },

  async getAllUsers(limit = 20, offset = 0) {
    try {
      const users = await db.User.findAll({
        attributes: { exclude: ['password'] },
        limit,
        offset,
        order: [['createdAt', 'DESC']],
      });

      return users;
    } catch (error) {
      throw error;
    }
  },

  async updateUserRole(userId, role) {
    try {
      const user = await db.User.findByPk(userId);

      if (!user) {
        throw {
          status: 404,
          message: 'User not found',
        };
      }

      await user.update({ role });

      return user;
    } catch (error) {
      throw error;
    }
  },

  async deactivateUser(userId) {
    try {
      const user = await db.User.findByPk(userId);

      if (!user) {
        throw {
          status: 404,
          message: 'User not found',
        };
      }

      await user.update({ isActive: false });

      return { message: 'User deactivated' };
    } catch (error) {
      throw error;
    }
  },
};

module.exports = adminService;
