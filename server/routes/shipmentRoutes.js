const express = require("express");
const router = express.Router();
const {
  getAllShipments,
  getShipmentById,
  trackShipmentByNumber,
  createShipment,
  updateShipment,
  deleteShipment,
  getDashboardStats,
} = require("../controllers/shipmentController");
const { protect } = require("../middleware/authMiddleware");

// Public tracking route — no login required
router.get("/track/:trackingNumber", trackShipmentByNumber);

// All other shipment routes require authentication
router.use(protect);
router.get("/stats", getDashboardStats);
router.route("/").get(getAllShipments).post(createShipment);
router.route("/:id").get(getShipmentById).put(updateShipment).delete(deleteShipment);

module.exports = router;
