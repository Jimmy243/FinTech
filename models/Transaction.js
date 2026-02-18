const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "LOAN_DISBURSEMENT",
        "LOAN_REPAYMENT",
        "PENALTY_APPLIED"
      ],
      required: true
    },

    referenceId: mongoose.Schema.Types.ObjectId,

    amount: Number,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
