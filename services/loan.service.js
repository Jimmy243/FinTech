const Loan = require("../models/Loan.js");
const LoanProduct = require("../models/LoanProduct.js");

const { checkBranchCashLimit } = require("./branch.service.js");
const { validateLoanRisk } = require("./risk.service.js");

const {
  ensureSufficientCash,
  recordCashMovement
} = require("./branchCash.service.js");

/**
 * Apply for loan
 */
exports.applyForLoan = async (clientId, productId, amount, branch) => {
  const product = await LoanProduct.findById(productId);

  if (!product || !product.isActive)
    throw new Error("Invalid loan product");

  if (amount < product.minAmount || amount > product.maxAmount)
    throw new Error("Amount outside product limits");

  return Loan.create({
    client: clientId,
    loanProduct: productId,
    amountRequested: amount,
    interestRate: product.interestRate,
    durationMonths: product.durationMonths,
    branch
  });
};

/**
 * Approve loan
 */
exports.approveLoan = async (loanId, approverId, approvedAmount) => {
  const loan = await Loan.findById(loanId);

  if (!loan || loan.status !== "APPLIED")
    throw new Error("Loan not eligible for approval");

  await validateLoanRisk(loan);

  loan.status = "APPROVED";
  loan.approvedBy = approverId;
  loan.approvedAmount = approvedAmount;

  loan.totalPayable =
    approvedAmount + (approvedAmount * loan.interestRate) / 100;

  return loan.save();
};

/**
 * Disburse loan (FINANCIAL OPERATION)
 */
exports.disburseLoan = async (loanId, userId) => {
  const loan = await Loan.findById(loanId).populate("branch");

  if (!loan) throw new Error("Loan not found");
  if (loan.status !== "APPROVED")
    throw new Error("Loan not approved");

  // 1️Policy check (branch rules)
  await checkBranchCashLimit(loan.branch._id, loan.approvedAmount);

  // Real cash availability check
  await ensureSufficientCash(loan.branch._id, loan.approvedAmount);

  // Record cash outflow (AUDIT & TRACEABILITY)
  await recordCashMovement({
    branch: loan.branch._id,
    type: "OUTFLOW",
    amount: loan.approvedAmount,
    source: "LOAN_DISBURSEMENT",
    referenceId: loan._id,
    performedBy: { _id: userId },  //user
    note: "Loan disbursement"
  });

  // Activate loan
  loan.status = "ACTIVE";
  loan.disbursedBy = userId;
  loan.disbursedAt = new Date();
  loan.startDate = new Date();

  loan.endDate = new Date();
  loan.endDate.setMonth(
    loan.endDate.getMonth() + loan.durationMonths
  );

  return loan.save();
};





































// const Loan = require("../models/Loan.js");
// const LoanProduct = require("../models/LoanProduct.js");
// const { checkBranchCashLimit } = require("./branch.service.js");
// const { validateLoanRisk } = require("./risk.service.js");


// exports.applyForLoan = async (clientId, productId, amount, branch) => {
//   const product = await LoanProduct.findById(productId);

//   if (!product || !product.isActive)
//     throw new Error("Invalid loan product");

//   if (amount < product.minAmount || amount > product.maxAmount)
//     throw new Error("Amount outside product limits");

//   return Loan.create({
//     client: clientId,
//     loanProduct: productId,
//     amountRequested: amount,
//     interestRate: product.interestRate,
//     durationMonths: product.durationMonths,
//     branch
//   });
// };


// exports.approveLoan = async (loanId, approverId, approvedAmount) => {
//   const loan = await Loan.findById(loanId);

//   if (!loan || loan.status !== "APPLIED")
//     throw new Error("Loan not eligible for approval");

//   await validateLoanRisk(loan);

//   loan.status = "APPROVED";
//   loan.approvedBy = approverId;
//   loan.approvedAmount = approvedAmount;

//   loan.totalPayable =
//     approvedAmount + (approvedAmount * loan.interestRate) / 100;

//   return loan.save();
// };

// // const loan = await Loan.findById(loanId);
// exports.disburseLoan = async (loanId, userId) => {
//   const loan = await Loan.findById(loanId).populate("branch");
  
//   if (!loan) throw new Error("Loan not found");
//   if (loan.status !== "APPROVED") throw new Error("Loan not approved");
  
//   await checkBranchCashLimit(loan.branch._id, loan.approvedAmount);

//   loan.status = "ACTIVE";
//   loan.disbursedBy = userId;
//   loan.disbursedAt = new Date();
//   loan.startDate = new Date();

//   loan.endDate = new Date();
//   loan.endDate.setMonth(
//     loan.endDate.getMonth() + loan.durationMonths
//   );

//   return loan.save();
// };
