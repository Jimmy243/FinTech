const Loan = require("../models/Loan.js");
const LoanRestructure = require("../models/LoanRestructure.js");
const LoanSchedule = require("../models/LoanSchedule.js");
const { generateSchedule } = require("./amortization.service.js");

exports.restructureLoan = async (
  loanId,
  newDuration,
  newInterestRate,
  reason,
  approverId
) => {
  const loan = await Loan.findById(loanId);

  if (!loan || loan.status !== "ACTIVE")
    throw new Error("Loan not eligible for restructuring");

  await LoanRestructure.create({
    loan: loan._id,
    oldDuration: loan.durationMonths,
    newDuration,
    oldInterestRate: loan.interestRate,
    newInterestRate,
    reason,
    approvedBy: approverId
  });

  // Cancel old schedules
  await LoanSchedule.updateMany(
    { loan: loan._id, status: "PENDING" },
    { status: "CANCELLED" }
  );

  loan.durationMonths = newDuration;
  loan.interestRate = newInterestRate;

  await loan.save();

  return generateSchedule(loan);
};
