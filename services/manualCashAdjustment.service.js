const ManualCashAdjustment = require("../models/ManualCashAdjustment");
const {
  recordCashMovement,
  ensureSufficientCash
} = require("./branchCash.service");

/**
 * Apply manual cash adjustment
 */
exports.adjustCash = async ({
  branch,
  type,
  amount,
  reason,
  user,
  note
}) => {
  if (type === "OUTFLOW") {
    await ensureSufficientCash(branch, amount);
  }
  // Record adjustment
  const adjustment = await ManualCashAdjustment.create({
    branch,
    type,
    amount,
    reason,
    approvedBy: user._id,
    note
  });

  // Reflect in branch cash ledger
  await recordCashMovement({
    branch,
    type,
    amount,
    source: "MANUAL_ADJUSTMENT",
    referenceId: adjustment._id,
    user,
    note: reason
  });

  return adjustment;
};
