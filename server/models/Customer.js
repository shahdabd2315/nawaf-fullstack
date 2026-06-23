/**
 * Customer Model
 * Represents a business customer who ships cargo through Al Nawaf.
 * Each customer can have multiple associated shipments.
 */

const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "اسم العميل مطلوب"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "رقم الهاتف مطلوب"],
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    address: {
      type: String,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
    // Virtual field: allows populating shipments related to this customer
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: count how many shipments this customer has
customerSchema.virtual("shipments", {
  ref: "Shipment",
  localField: "_id",
  foreignField: "customerId",
  count: true,
});

module.exports = mongoose.model("Customer", customerSchema);
