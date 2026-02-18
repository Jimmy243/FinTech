const mongoose = require("mongoose");

const loanRestructureSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan",
      required: true
    },

    oldDuration: Number,
    newDuration: Number,

    oldInterestRate: Number,
    newInterestRate: Number,

    reason: String,

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    restructuredAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("LoanRestructure", loanRestructureSchema);
