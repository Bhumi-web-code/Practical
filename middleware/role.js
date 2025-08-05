function roleMiddleware(requiredRoles = []) {
  return (req, res, next) => {
    if (!requiredRoles.includes(req.user.group)) {
      return res.status(403).json({ message: 'Permission denied' });
    }
    next();
  };
}

module.exports = roleMiddleware;
