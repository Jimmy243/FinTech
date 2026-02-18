const mongoose = require("mongoose");

const ledgerEntrySchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true
    },

    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction"
    },

    debit: { type: Number, default: 0 },
    credit: { type: Number, default: 0 },

    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("LedgerEntry", ledgerEntrySchema);
