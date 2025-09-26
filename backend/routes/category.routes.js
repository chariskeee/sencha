const express = require('express');
const router = express.Router();
const categoryCtrl = require('../controllers/category.server.controller');

// GET /api/categories
router.get('/', categoryCtrl.get);

// POST /api/categories/seed (optional helper)
router.post('/seed', categoryCtrl.seed);

module.exports = router;
