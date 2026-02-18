const mongoose = require("mongoose");

const loanProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      enum: ["AGRICULTURAL", "SME", "EDUCATION", "CONSTRUCTION"],
      required: true
    },

    interestRate: {
      type: Number,
      required: true,
      min: 0
    },

    interestType: {
      type: String,
      enum: ["FLAT", "REDUCING"],
      default: "REDUCING"
    },

    durationMonths: {
      type: Number,
      required: true,
      min: 1
    },

    repaymentFrequency: {
      type: String,
      enum: ["WEEKLY", "MONTHLY"],
      default: "MONTHLY"
    },

    penaltyRate: {
      type: Number,
      default: 0
    },

    minAmount: {
      type: Number,
      required: true
    },

    maxAmount: {
      type: Number,
      required: true
    },

    requiresKYC: {
      type: Boolean,
      default: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoanProduct", loanProductSchema);
