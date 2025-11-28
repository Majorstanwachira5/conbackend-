module.exports = function(allowedRoles) {
  return function(req, res, next) {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const { role } = req.user;

    if (allowedRoles.includes(role)) {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden' });
    }
  };
};
