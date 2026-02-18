exports.authorize = (permissions = []) => {
  return (req, res, next) => {
    const userPermissions = req.user.role.permissions;
    const allowed = permissions.every(p => userPermissions.includes(p));

    if (!allowed)
      return res.status(403).json({ message: "Access denied" });

    next(); 
  };
};
