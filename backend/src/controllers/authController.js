const authService = require('../services/authService');

const authController = {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      res.status(201).json({
        message: 'Registration successful',
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      res.status(200).json({
        message: 'Login successful',
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  },

  async getProfile(req, res, next) {
    try {
      const user = await authService.getUserById(req.user.id);
      const { password, ...userWithoutPassword } = user.toJSON();
      res.status(200).json(userWithoutPassword);
    } catch (error) {
      next(error);
    }
  },

  async updateProfile(req, res, next) {
    try {
      const user = await authService.updateUser(req.user.id, req.body);
      res.status(200).json({
        message: 'Profile updated successfully',
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  async changePassword(req, res, next) {
    try {
      const result = await authService.changePassword(
        req.user.id,
        req.body.oldPassword,
        req.body.newPassword
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

module.exports = authController;
