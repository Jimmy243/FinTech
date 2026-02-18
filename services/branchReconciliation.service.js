const BranchCashReconciliation = require("../models/BranchCashReconciliation");
const { getBranchCashBalance } = require("./branchCash.service");
const fraudService = require("./fraudDetection.service");

/**
 * Perform daily branch reconciliation
 */
exports.reconcileBranchCash = async ({
  branch,
  physicalCashCounted,
  user,
  note
}) => {
  const systemCashBalance = await getBranchCashBalance(branch);

  const difference = physicalCashCounted - systemCashBalance;

  let status = "BALANCED";
  if (difference < 0) status = "SHORTAGE";
  if (difference > 0) status = "SURPLUS";

  // Save reconciliation FIRST
  const reconciliation = await BranchCashReconciliation.create({
    branch,
    date: new Date(),
    systemCashBalance,
    physicalCashCounted,
    difference,
    status,
    performedBy: user._id,
    note
  });

  // Run fraud detection AFTER saving
  if (status === "SHORTAGE") {
    await fraudService.detectRepeatedCashShortage(
      branch,
      user._id
    );
  }

  return reconciliation;
};
