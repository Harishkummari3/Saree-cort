const sareeService = require('../services/sareeService');

const sareeController = {
  async getAllSarees(req, res, next) {
    try {
      const sarees = await sareeService.getAllSarees(req.query);
      res.status(200).json(sarees);
    } catch (error) {
      next(error);
    }
  },

  async getSareeById(req, res, next) {
    try {
      const saree = await sareeService.getSareeById(req.params.id);
      res.status(200).json(saree);
    } catch (error) {
      next(error);
    }
  },

  async searchSarees(req, res, next) {
    try {
      const sarees = await sareeService.searchSarees(req.query.q);
      res.status(200).json(sarees);
    } catch (error) {
      next(error);
    }
  },

  async filterSarees(req, res, next) {
    try {
      const sarees = await sareeService.filterSarees(req.query);
      res.status(200).json(sarees);
    } catch (error) {
      next(error);
    }
  },

  async createSaree(req, res, next) {
    try {
      const saree = await sareeService.createSaree(req.body, req.files);
      res.status(201).json({
        message: 'Saree created successfully',
        saree,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateSaree(req, res, next) {
    try {
      const saree = await sareeService.updateSaree(
        req.params.id,
        req.body,
        req.files
      );
      res.status(200).json({
        message: 'Saree updated successfully',
        saree,
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteSaree(req, res, next) {
    try {
      const result = await sareeService.deleteSaree(req.params.id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

module.exports = sareeController;
