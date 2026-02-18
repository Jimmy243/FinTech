const Loan = require("../models/Loan.js");

exports.createLoanTopUp = async (
  originalLoanId,
  topUpAmount,
  productId,
  userId
) => {
  const originalLoan = await Loan.findById(originalLoanId);

  if (!originalLoan || originalLoan.status !== "ACTIVE")
    throw new Error("Loan not eligible for top-up");

  const outstanding =
    originalLoan.totalPayable - originalLoan.totalRepaid;

  originalLoan.status = "CLOSED";
  await originalLoan.save();

  return Loan.create({
    client: originalLoan.client,
    loanProduct: productId,
    amountRequested: outstanding + topUpAmount,
    branch: originalLoan.branch,
    status: "APPLIED",
    createdBy: userId
  });
};
