const db = require('../models');
const { hashPassword, comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');

const authService = {
  async register(userData) {
    try {
      const existingUser = await db.User.findOne({
        where: { email: userData.email },
      });

      if (existingUser) {
        throw {
          status: 409,
          message: 'Email already registered',
        };
      }

      const hashedPassword = await hashPassword(userData.password);

      const user = await db.User.create({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        password: hashedPassword,
        role: 'user',
      });

      const token = generateToken(user);

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
        token,
      };
    } catch (error) {
      throw error;
    }
  },

  async login(credentials) {
    try {
      const user = await db.User.findOne({
        where: { email: credentials.email },
      });

      if (!user) {
        throw {
          status: 401,
          message: 'Invalid email or password',
        };
      }

      const isPasswordValid = await comparePassword(
        credentials.password,
        user.password
      );

      if (!isPasswordValid) {
        throw {
          status: 401,
          message: 'Invalid email or password',
        };
      }

      await user.update({ lastLogin: new Date() });

      const token = generateToken(user);

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
        token,
      };
    } catch (error) {
      throw error;
    }
  },

  async getUserById(userId) {
    try {
      const user = await db.User.findByPk(userId, {
        attributes: { exclude: ['password'] },
      });

      if (!user) {
        throw {
          status: 404,
          message: 'User not found',
        };
      }

      return user;
    } catch (error) {
      throw error;
    }
  },

  async updateUser(userId, userData) {
    try {
      const user = await db.User.findByPk(userId);

      if (!user) {
        throw {
          status: 404,
          message: 'User not found',
        };
      }

      await user.update(userData);

      return {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
      };
    } catch (error) {
      throw error;
    }
  },

  async changePassword(userId, oldPassword, newPassword) {
    try {
      const user = await db.User.findByPk(userId);

      if (!user) {
        throw {
          status: 404,
          message: 'User not found',
        };
      }

      const isPasswordValid = await comparePassword(oldPassword, user.password);

      if (!isPasswordValid) {
        throw {
          status: 401,
          message: 'Current password is incorrect',
        };
      }

      const hashedPassword = await hashPassword(newPassword);
      await user.update({ password: hashedPassword });

      return { message: 'Password changed successfully' };
    } catch (error) {
      throw error;
    }
  },
};

module.exports = authService;
