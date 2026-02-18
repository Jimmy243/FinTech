const BranchCashLedger = require("../models/BranchCashLedger");
/**
 * Get current branch cash balance
 */
exports.getBranchCashBalance = async (branchId) => {
  const entries = await BranchCashLedger.find({ branch: branchId });

  return entries.reduce((balance, entry) => {
    return entry.type === "INFLOW"
      ? balance + entry.amount
      : balance - entry.amount;
  }, 0);
};

/**
 * Record cash movement
 */
exports.recordCashMovement = async ({
  branch,
  type,
  amount,
  source,
  referenceId,
  user,
  note
}) => {
  return BranchCashLedger.create({
    branch,
    type,
    amount,
    source,
    referenceId,
    performedBy: user._id,
    note
  });
};

/**
 * Ensure branch has enough cash
 */
exports.ensureSufficientCash = async (branchId, amount) => {
  const balance = await exports.getBranchCashBalance(branchId);

  if (amount > balance) {
    throw new Error("Insufficient branch cash balance");
  }
};
