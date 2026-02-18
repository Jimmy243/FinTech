const mongoose = require("mongoose");

const savingsTransactionSchema = new mongoose.Schema({
  savingsAccount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Savings",
    required: true
  },

  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },

  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true
  },

  type: {
    type: String,
    enum: ["DEPOSIT", "WITHDRAWAL", "INTEREST"],
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  reference: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("SavingsTransaction", savingsTransactionSchema);
