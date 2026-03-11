const bcrypt = require('bcryptjs');
const { users, getNextId } = require('../data/users');

/**
 * GET /api/users
 * Tüm kullanıcıları listele (şifre hariç)
 */
const getAllUsers = (req, res) => {
  const safeUsers = users.map(({ password, ...user }) => user);

  return res.status(200).json({
    success: true,
    count: safeUsers.length,
    data: safeUsers,
  });
};

/**
 * GET /api/users/:id
 * ID'ye göre tek bir kullanıcı getir
 */
const getUserById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Kullanıcı bulunamadı.',
    });
  }

  const { password, ...safeUser } = user;

  return res.status(200).json({
    success: true,
    data: safeUser,
  });
};

/**
 * POST /api/users
 * Yeni kullanıcı oluştur
 */
const createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // Gerekli alanları kontrol et
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Kullanıcı adı, email ve şifre gereklidir.',
      });
    }

    // Kullanıcı adı veya email mevcut mu kontrol et
    const existingUser = users.find(
      (u) => u.username === username || u.email === email
    );

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Bu kullanıcı adı veya email zaten kayıtlı.',
      });
    }

    // Şifreyi hashle
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: getNextId(),
      username,
      email,
      password: hashedPassword,
      role: role || 'User',
    };

    users.push(newUser);

    const { password: _, ...safeUser } = newUser;

    return res.status(201).json({
      success: true,
      message: 'Kullanıcı başarıyla oluşturuldu.',
      data: safeUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Sunucu hatası.',
      error: error.message,
    });
  }
};

/**
 * PUT /api/users/:id
 * Mevcut kullanıcıyı güncelle
 */
const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Kullanıcı bulunamadı.',
      });
    }

    const { username, email, password, role } = req.body;

    // Güncelleme verilerini hazırla
    if (username) users[userIndex].username = username;
    if (email) users[userIndex].email = email;
    if (role) users[userIndex].role = role;

    if (password) {
      users[userIndex].password = await bcrypt.hash(password, 10);
    }

    const { password: _, ...safeUser } = users[userIndex];

    return res.status(200).json({
      success: true,
      message: 'Kullanıcı başarıyla güncellendi.',
      data: safeUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Sunucu hatası.',
      error: error.message,
    });
  }
};

/**
 * DELETE /api/users/:id
 * Kullanıcıyı sil
 */
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Kullanıcı bulunamadı.',
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];
  const { password, ...safeUser } = deletedUser;

  return res.status(200).json({
    success: true,
    message: 'Kullanıcı başarıyla silindi.',
    data: safeUser,
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
