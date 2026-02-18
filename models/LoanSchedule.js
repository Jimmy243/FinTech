const mongoose = require("mongoose");

const loanScheduleSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan",
      required: true
    },

    installmentNumber: Number,

    dueDate: Date,

    principal: Number,
    interest: Number,
    totalDue: Number,

    status: {
      type: String,
      enum: ["PENDING", "PAID", "OVERDUE"],
      default: "PENDING"
    },

    paidAt: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoanSchedule", loanScheduleSchema);
