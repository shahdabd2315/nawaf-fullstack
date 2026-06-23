/**
 * Shipment Model
 * The core entity of the system. Represents a single delivery order
 * from origin to destination, linked to a customer, driver, and vehicle.
 */

const mongoose = require("mongoose");

const shipmentSchema = new mongoose.Schema(
  {
    // Auto-generated human-readable tracking number, e.g. "NWF-20241015-4821"
    trackingNumber: {
      type: String,
      unique: true,
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: [true, "معرّف العميل مطلوب"],
    },

    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null,
    },

    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      default: null,
    },

    origin: {
      type: String,
      required: [true, "مدينة الإرسال مطلوبة"],
      trim: true,
    },

    destination: {
      type: String,
      required: [true, "مدينة الوجهة مطلوبة"],
      trim: true,
    },

    cargoType: {
      type: String,
      default: "general",
    },

    // Weight in kilograms
    weight: {
      type: Number,
      required: [true, "وزن الشحنة مطلوب"],
      min: [1, "الوزن يجب أن يكون أكثر من 1 كغ"],
    },

    // Price in Saudi Riyals
    price: {
      type: Number,
      default: 0,
    },

    shipmentStatus: {
      type: String,
      enum: ["pending", "in_transit", "delivered", "delayed", "cancelled"],
      default: "pending",
    },

    // Expected delivery date
    deliveryDate: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook: Auto-generate a tracking number for new shipments.
 * Format: NWF-YYYYMMDD-XXXX (where XXXX is a random 4-digit number)
 * This gives customers a memorable, human-readable reference.
 */
shipmentSchema.pre("save", function (next) {
  if (!this.trackingNumber) {
    const date = new Date();
    const datePart = date.toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    this.trackingNumber = `NWF-${datePart}-${randomPart}`;
  }
  next();
});

module.exports = mongoose.model("Shipment", shipmentSchema);
