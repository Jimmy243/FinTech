const mongoose = require("mongoose");

const cashLedgerSchema = new mongoose.Schema(
  {
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    },
    type: {
      type: String,
      enum: [
        "LOAN_DISBURSEMENT",
        "SAVINGS_WITHDRAWAL",
        "SAVINGS_DEPOSIT",
        "CASH_REPLENISHMENT",
        "ADJUSTMENT"
      ],
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    balanceAfter: {
      type: Number,
      required: true
    },
    reference: {
      type: String
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CashLedger", cashLedgerSchema);
