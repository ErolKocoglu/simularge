const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/rbac');
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

// Tüm user route'ları auth + Admin yetkisi gerektirir
router.use(authenticate);
router.use(authorize('Admin'));

// GET /api/users — Tüm kullanıcıları listele
router.get('/', getAllUsers);

// GET /api/users/:id — Tek kullanıcı getir
router.get('/:id', getUserById);

// POST /api/users — Yeni kullanıcı oluştur
router.post('/', createUser);

// PUT /api/users/:id — Kullanıcı güncelle
router.put('/:id', updateUser);

// DELETE /api/users/:id — Kullanıcı sil
router.delete('/:id', deleteUser);

module.exports = router;
