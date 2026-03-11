/**
 * Role-Based Access Control (RBAC) middleware'i
 * Sadece belirtilen rollere sahip kullanıcıların erişimine izin verir.
 *
 * Kullanım: authorize('Admin') veya authorize('Admin', 'User')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Kimlik doğrulaması yapılmamış.',
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Bu işlem için yetkiniz bulunmamaktadır.',
      });
    }

    next();
  };
};

module.exports = authorize;
