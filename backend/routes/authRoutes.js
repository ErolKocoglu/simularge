const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');

// POST /api/login — Kullanıcı girişi
router.post('/login', login);

module.exports = router;
