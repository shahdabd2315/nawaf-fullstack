/**
 * Error Handling Middleware
 * Centralizes error responses so every route handler can simply call next(error).
 * Distinguishes between known operational errors and unexpected bugs.
 */

/**
 * notFound
 * Catches requests to undefined routes and passes a 404 error forward.
 */
const notFound = (req, res, next) => {
  const error = new Error(`المسار غير موجود: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * errorHandler
 * Global error handler. Formats all errors into a consistent JSON shape.
 * In development mode, the full stack trace is included for easier debugging.
 */
const errorHandler = (err, req, res, next) => {
  // Sometimes a 200 slips through even with an error — default to 500
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Handle Mongoose CastError (e.g. invalid ObjectId in URL param)
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "معرّف غير صالح",
    });
  }

  // Handle Mongoose duplicate key error (e.g. duplicate email or license)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      message: `القيمة المدخلة في حقل "${field}" مكررة. يرجى استخدام قيمة مختلفة.`,
    });
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(". "),
    });
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || "حدث خطأ في الخادم",
    // Include stack trace only in development builds
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

module.exports = { notFound, errorHandler };
