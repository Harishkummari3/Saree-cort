const express = require('express');
const sareeController = require('../controllers/sareeController');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', sareeController.getAllSarees);
router.get('/search', sareeController.searchSarees);
router.get('/filter', sareeController.filterSarees);
router.get('/:id', sareeController.getSareeById);

router.post('/', authMiddleware, adminMiddleware, upload.array('images', 5), sareeController.createSaree);
router.put('/:id', authMiddleware, adminMiddleware, upload.array('images', 5), sareeController.updateSaree);
router.delete('/:id', authMiddleware, adminMiddleware, sareeController.deleteSaree);

module.exports = router;
