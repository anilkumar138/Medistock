const mongoose = require("mongoose");

const usageHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    medicine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Medicine",
      required: true,
    },

    quantityUsed: {
      type: Number,
      required: [true, "Quantity used is required"],
      min: [1, "Quantity used must be at least 1"],
    },

    usedAt: {
      type: Date,
      default: Date.now,
    },

    note: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const UsageHistory = mongoose.model(
  "UsageHistory",
  usageHistorySchema
);

module.exports = UsageHistory;