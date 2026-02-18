const mongoose = require("mongoose");

const penaltySchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan"
    },

    schedule: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LoanSchedule"
    },

    amount: Number,

    reason: String,

    appliedDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Penalty", penaltySchema);
