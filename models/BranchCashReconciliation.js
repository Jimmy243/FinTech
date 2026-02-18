const mongoose = require("mongoose");

const branchCashReconciliationSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true
  },

  date: {
    type: Date,
    required: true
  },

  systemCashBalance: {
    type: Number,
    required: true
  },

  physicalCashCounted: {
    type: Number,
    required: true
  },

  difference: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["BALANCED", "SHORTAGE", "SURPLUS"],
    required: true
  },

  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  note: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model(
  "BranchCashReconciliation",
  branchCashReconciliationSchema
);
