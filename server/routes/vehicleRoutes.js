const express = require("express");
const router = express.Router();
const { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle } = require("../controllers/vehicleController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.route("/").get(getAllVehicles).post(createVehicle);
router.route("/:id").get(getVehicleById).put(updateVehicle).delete(deleteVehicle);

module.exports = router;
