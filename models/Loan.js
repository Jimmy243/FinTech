const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true
    },

    loanProduct: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LoanProduct",
      required: true
    },

    amountRequested: {
      type: Number,
      required: true
    },

    approvedAmount: Number,

    interestRate: Number,

    durationMonths: Number,

    status: {
      type: String,
      enum: [
        "APPLIED",
        "APPROVED",
        "DISBURSED",
        "ACTIVE",
        "CLOSED",
        "DEFAULTED"
      ],
      default: "APPLIED"
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    disbursedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    disbursedAt: Date,

    startDate: Date,
    endDate: Date,

    totalPayable: Number,
    totalRepaid: {
      type: Number,
      default: 0
    },

    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Loan", loanSchema);
