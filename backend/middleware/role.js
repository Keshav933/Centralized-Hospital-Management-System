









const role = (...allowedRoles) => {

  return (req, res, next) => {

    
    
    if (!allowedRoles.includes(req.user.role)) {

      return res.status(403).json({
        success: false,
        message: `Access denied. This route is only for: ${allowedRoles.join(", ")}`,
      });

    }

    
    next();

  };

};

module.exports = role;