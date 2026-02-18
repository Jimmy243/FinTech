const mongoose = require("mongoose");

const repaymentSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan",
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    paymentDate: {
      type: Date,
      default: Date.now
    },

    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Repayment", repaymentSchema);
