/**
 * Vehicle Model
 * Represents a truck or delivery vehicle in the Al Nawaf fleet.
 */

const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    plateNumber: {
      type: String,
      required: [true, "رقم اللوحة مطلوب"],
      unique: true,
      trim: true,
      uppercase: true,
    },

    type: {
      type: String,
      required: [true, "نوع المركبة مطلوب"],
      enum: ["large_truck", "medium_truck", "small_truck", "van"],
      default: "medium_truck",
    },

    // Capacity in kilograms
    capacity: {
      type: Number,
      required: [true, "سعة الحمولة مطلوبة"],
      min: [100, "الحمولة يجب أن تكون أكثر من 100 كغ"],
    },

    status: {
      type: String,
      enum: ["available", "on_trip", "maintenance"],
      default: "available",
    },

    year: {
      type: Number,
      default: new Date().getFullYear(),
    },

    // Optional: which driver is currently assigned
    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
