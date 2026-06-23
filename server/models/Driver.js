/**
 * Driver Model
 * Represents a delivery driver employed by Al Nawaf.
 */

const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "اسم السائق مطلوب"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "رقم الهاتف مطلوب"],
      trim: true,
    },

    licenseNumber: {
      type: String,
      required: [true, "رقم الرخصة مطلوب"],
      unique: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["available", "on_trip", "on_leave"],
      default: "available",
    },

    totalTrips: {
      type: Number,
      default: 0,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4.5,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Driver", driverSchema);
