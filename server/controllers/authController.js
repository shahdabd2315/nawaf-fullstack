/**
 * Auth Controller
 * Handles user registration, login, and profile retrieval.
 * Generates JWTs that the frontend stores and sends with every API request.
 */

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * generateToken
 * Creates a signed JWT containing the user's ID.
 * Expiry is controlled by JWT_EXPIRE in .env (default: 7 days).
 *
 * @param {string} userId - MongoDB ObjectId of the user
 * @returns {string} Signed JWT string
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

/**
 * registerUser
 * POST /api/auth/register
 * Creates a new user account. Prevents duplicate emails.
 * Returns a JWT so the user is immediately logged in after registration.
 */
const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password, role } = req.body;

    // Check if this email is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400);
      throw new Error("هذا البريد الإلكتروني مسجل مسبقاً.");
    }

    const user = await User.create({ fullName, email, password, role });

    res.status(201).json({
      success: true,
      message: "تم إنشاء الحساب بنجاح",
      data: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * loginUser
 * POST /api/auth/login
 * Validates credentials and returns a JWT on success.
 * Deliberately uses a vague error message to prevent email enumeration.
 */
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error("يرجى إدخال البريد الإلكتروني وكلمة المرور.");
    }

    // Explicitly select password because the schema hides it by default
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error("بيانات الدخول غير صحيحة. يرجى المحاولة مجدداً.");
    }

    res.json({
      success: true,
      message: "تم تسجيل الدخول بنجاح",
      data: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * getLoggedInUser
 * GET /api/auth/me
 * Returns the currently authenticated user's profile.
 * Used by the frontend to restore session state on page refresh.
 */
const getLoggedInUser = async (req, res) => {
  res.json({
    success: true,
    data: {
      _id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      role: req.user.role,
    },
  });
};

module.exports = { registerUser, loginUser, getLoggedInUser };
