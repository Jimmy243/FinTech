const mongoose = require("mongoose");

const branchCashLedgerSchema = new mongoose.Schema({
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

  source: {
    type: String,
    enum: [
      "LOAN_DISBURSEMENT",
      "LOAN_REPAYMENT",
      "SAVINGS_DEPOSIT",
      "SAVINGS_WITHDRAWAL",
      "MANUAL_ADJUSTMENT"
    ],
    required: true
  },

  referenceId: {
    type: mongoose.Schema.Types.ObjectId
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

module.exports = mongoose.model("BranchCashLedger", branchCashLedgerSchema);
