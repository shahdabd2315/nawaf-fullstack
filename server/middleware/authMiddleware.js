/**
 * Authentication Middleware
 * Verifies JWT tokens on protected routes.
 * Attaches the decoded user payload to req.user for downstream handlers.
 */

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * protect
 * Middleware that guards routes requiring a valid login session.
 * Reads the token from the Authorization header (Bearer scheme).
 */
const protect = async (req, res, next) => {
  let token;

  // Check for Bearer token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "غير مصرح لك. يرجى تسجيل الدخول أولاً.",
    });
  }

  try {
    // Verify the token signature and expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user document (minus password) to the request
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "المستخدم غير موجود. يرجى تسجيل الدخول مجدداً.",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "الجلسة منتهية. يرجى تسجيل الدخول مجدداً.",
    });
  }
};

/**
 * authorizeAdmin
 * Restricts a route to admin users only.
 * Must be used after `protect`.
 */
const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "هذه العملية متاحة للمديرين فقط.",
    });
  }
  next();
};

module.exports = { protect, authorizeAdmin };
