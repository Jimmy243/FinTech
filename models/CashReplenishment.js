const mongoose = require("mongoose");

const cashReplenishmentSchema = new mongoose.Schema(
  {
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING"
    },
    note: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CashReplenishment", cashReplenishmentSchema);
