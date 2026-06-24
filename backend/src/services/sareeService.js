const db = require('../models');
const { uploadToS3, deleteFromS3 } = require('../utils/s3');
const { Op } = require('sequelize');

const sareeService = {
  async getAllSarees(params) {
    try {
      const { limit = 20, offset = 0, category, minPrice, maxPrice, color } = params;

      const where = { isActive: true };

      if (category) where.category = category;
      if (color) where.color = color;
      if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice) where.price[Op.gte] = minPrice;
        if (maxPrice) where.price[Op.lte] = maxPrice;
      }

      const sarees = await db.Saree.findAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']],
      });

      return sarees;
    } catch (error) {
      throw error;
    }
  },

  async getSareeById(sareeId) {
    try {
      const saree = await db.Saree.findByPk(sareeId, {
        include: {
          model: db.Review,
          include: { model: db.User, attributes: ['firstName', 'lastName'] },
        },
      });

      if (!saree) {
        throw {
          status: 404,
          message: 'Saree not found',
        };
      }

      return saree;
    } catch (error) {
      throw error;
    }
  },

  async searchSarees(query) {
    try {
      const sarees = await db.Saree.findAll({
        where: {
          [Op.or]: [
            { name: { [Op.iLike]: `%${query}%` } },
            { description: { [Op.iLike]: `%${query}%` } },
            { category: { [Op.iLike]: `%${query}%` } },
          ],
          isActive: true,
        },
        limit: 20,
      });

      return sarees;
    } catch (error) {
      throw error;
    }
  },

  async filterSarees(filters) {
    try {
      const where = { isActive: true };

      if (filters.category) where.category = filters.category;
      if (filters.color) where.color = filters.color;
      if (filters.occasion) where.occasion = filters.occasion;

      if (filters.minPrice || filters.maxPrice) {
        where.price = {};
        if (filters.minPrice) where.price[Op.gte] = filters.minPrice;
        if (filters.maxPrice) where.price[Op.lte] = filters.maxPrice;
      }

      const sarees = await db.Saree.findAll({
        where,
        limit: 20,
      });

      return sarees;
    } catch (error) {
      throw error;
    }
  },

  async createSaree(sareeData, imageFiles) {
    try {
      const imageUrls = [];

      if (imageFiles && imageFiles.length > 0) {
        for (const file of imageFiles) {
          const imageUrl = await uploadToS3(file, 'sarees');
          imageUrls.push(imageUrl);
        }
      }

      const saree = await db.Saree.create({
        name: sareeData.name,
        description: sareeData.description,
        price: sareeData.price,
        discount: sareeData.discount || 0,
        category: sareeData.category,
        color: sareeData.color,
        fabricType: sareeData.fabricType,
        occasion: sareeData.occasion,
        stock: sareeData.stock,
        images: imageUrls,
      });

      return saree;
    } catch (error) {
      throw error;
    }
  },

  async updateSaree(sareeId, sareeData, imageFiles) {
    try {
      const saree = await db.Saree.findByPk(sareeId);

      if (!saree) {
        throw {
          status: 404,
          message: 'Saree not found',
        };
      }

      const imageUrls = saree.images || [];

      if (imageFiles && imageFiles.length > 0) {
        for (const file of imageFiles) {
          const imageUrl = await uploadToS3(file, 'sarees');
          imageUrls.push(imageUrl);
        }
      }

      await saree.update({
        name: sareeData.name || saree.name,
        description: sareeData.description || saree.description,
        price: sareeData.price || saree.price,
        discount: sareeData.discount !== undefined ? sareeData.discount : saree.discount,
        category: sareeData.category || saree.category,
        color: sareeData.color || saree.color,
        fabricType: sareeData.fabricType || saree.fabricType,
        occasion: sareeData.occasion || saree.occasion,
        stock: sareeData.stock !== undefined ? sareeData.stock : saree.stock,
        images: imageUrls,
      });

      return saree;
    } catch (error) {
      throw error;
    }
  },

  async deleteSaree(sareeId) {
    try {
      const saree = await db.Saree.findByPk(sareeId);

      if (!saree) {
        throw {
          status: 404,
          message: 'Saree not found',
        };
      }

      if (saree.images) {
        for (const imageUrl of saree.images) {
          await deleteFromS3(imageUrl);
        }
      }

      await saree.destroy();

      return { message: 'Saree deleted successfully' };
    } catch (error) {
      throw error;
    }
  },
};

module.exports = sareeService;
