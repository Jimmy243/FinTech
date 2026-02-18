const mongoose = require("mongoose");

const manualCashAdjustmentSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true
  },

  type: {
    type: String,
    enum: ["INFLOW", "OUTFLOW"],
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  reason: {
    type: String,
    required: true
  },

  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  note: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model(
  "ManualCashAdjustment",
  manualCashAdjustmentSchema
);
