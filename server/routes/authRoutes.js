/**
 * Auth Routes
 * POST /api/auth/register  — Create a new user account
 * POST /api/auth/login     — Log in and receive a JWT
 * GET  /api/auth/me        — Get the logged-in user's profile (protected)
 */

const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getLoggedInUser } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getLoggedInUser);

module.exports = router;
