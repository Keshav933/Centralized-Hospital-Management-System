const jwt = require("jsonwebtoken");
const User = require("../models/auth/User");












const protect = async (req, res, next) => {

  try {

    let token;

    
    
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      
      token = req.headers.authorization.split(" ")[1];
    }

    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "You are not logged in. Please login first.",
      });
    }

    
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    

    
    const user = await User.findById(decoded.id);

    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please login again.",
      });
    }

    
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Your account has been deactivated.",
      });
    }

    
    
    req.user = {
      id: user._id,
      role: user.role,
      profileId: user.profileId,
    };

    
    next();

  } catch (error) {

    
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });

  }

};

module.exports = protect;