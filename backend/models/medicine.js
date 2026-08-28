const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
      minlength: [2, "Medicine name must be at least 2 characters"],
      maxlength: [100, "Medicine name cannot exceed 100 characters"],
    },

    category: {
      type: String,
      trim: true,
      default: "Other",
    },

    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [0, "Quantity cannot be negative"],
      default: 0,
    },

    unit: {
      type: String,
      trim: true,
      default: "pcs",
    },

    expiryDate: {
      type: Date,
      required: [true, "Expiry date is required"],
    },

    manufacturer: {
      type: String,
      trim: true,
      default: "",
    },

    batchNumber: {
      type: String,
      trim: true,
      default: "",
    },

    lowStockThreshold: {
      type: Number,
      min: [0, "Low stock threshold cannot be negative"],
      default: 5,
    },
  },
  {
    timestamps: true,
  }
);

const Medicine = mongoose.model("Medicine", medicineSchema);

module.exports = Medicine;