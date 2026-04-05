require("dotenv").config();
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

 async function isAuthenticated(req, res, next) {
  try {
    let token;
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) return res.status(401).json({ message: "Unauthorirzed" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await userModel.findById(  decoded.userId ).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User not found",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = isAuthenticated;
