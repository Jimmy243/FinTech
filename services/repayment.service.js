const Loan = require("../models/Loan.js");
const Repayment = require("../models/Repayment.js");
const {
  recordCashMovement
} = require("./branchCash.service.js");

exports.collectRepayment = async (loanId, amount, userId) => {
  const loan = await Loan.findById(loanId);
  if (!loan || loan.status !== "ACTIVE")
    throw new Error("Loan not active");

  loan.totalRepaid += amount;

  if (loan.totalRepaid >= loan.totalPayable) {
    loan.status = "CLOSED";
  }

  await loan.save();

  await recordCashMovement({
  branch: loan.branch,
  type: "INFLOW",
  amount: amount,
  source: "LOAN_REPAYMENT",
  referenceId: loan._id,
  performedBy: { _id: userId },
});

  return Repayment.create({
    loan: loanId,
    amount,
    collectedBy: userId
  });
};
