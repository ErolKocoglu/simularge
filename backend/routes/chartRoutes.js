const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { getChartData, getChartData3D } = require('../controllers/chartController');

// GET /api/chart-data — Auth gerektirir
router.get('/chart-data', authenticate, getChartData);

// GET /api/chart-data-3d — Mesh verisi
router.get('/chart-data-3d', authenticate, getChartData3D);

module.exports = router;
