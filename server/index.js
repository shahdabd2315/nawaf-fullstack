/**
 * Al Nawaf Shipping System — Express Server
 * Designed & Developed by Shahd Abdulrahman & Lynn Zarifa
 *
 * Entry point: wires together middleware, routes, and database connection.
 * Follows a clean layered structure: config → middleware → routes → error handling.
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDatabase = require("./config/database");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Route modules
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const driverRoutes = require("./routes/driverRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const shipmentRoutes = require("./routes/shipmentRoutes");

// Connect to MongoDB before starting the server
connectDatabase();

const app = express();

// ─── MIDDLEWARE ──────────────────────────────────────────────────────────────

// CORS: allow requests from the React development server
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// HTTP request logger (only in development)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// ─── ROUTES ──────────────────────────────────────────────────────────────────

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Al Nawaf API is running ✅" });
});

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/shipments", shipmentRoutes);

// ─── ERROR HANDLING ──────────────────────────────────────────────────────────

app.use(notFound);
app.use(errorHandler);

// ─── START SERVER ─────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV}]`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});
