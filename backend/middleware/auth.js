const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/config');

/**
 * JWT Token doğrulama middleware'i
 * Authorization header'dan Bearer token'ı alır ve doğrular.
 */
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Erişim reddedildi. Token bulunamadı.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Geçersiz veya süresi dolmuş token.',
    });
  }
};

module.exports = authenticate;
