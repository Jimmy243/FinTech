const BranchCashLedger = require("../models/BranchCashLedger");
const BranchCashReconciliation = require("../models/BranchCashReconciliation");

/**
 * Generate end-of-day report for a branch
 */
exports.generateEndOfDayReport = async (branchId, date = new Date()) => {
  const start = new Date(date.setHours(0, 0, 0, 0));
  const end = new Date(date.setHours(23, 59, 59, 999));

  // All cash movements of the day
  const ledgerEntries = await BranchCashLedger.find({
    branch: branchId,
    createdAt: { $gte: start, $lte: end }
  });

  let inflow = 0;
  let outflow = 0;

  ledgerEntries.forEach(entry => {
    if (entry.type === "INFLOW") inflow += entry.amount;
    if (entry.type === "OUTFLOW") outflow += entry.amount;
  });

  // Opening balance = balance before today
  const previousEntries = await BranchCashLedger.find({
    branch: branchId,
    createdAt: { $lt: start }
  });

  const openingBalance = previousEntries.reduce((balance, entry) => {
    return entry.type === "INFLOW"
      ? balance + entry.amount
      : balance - entry.amount;
  }, 0);

  const closingBalance = openingBalance + inflow - outflow;

  // Reconciliation
  const reconciliation = await BranchCashReconciliation.findOne({
    branch: branchId,
    createdAt: { $gte: start, $lte: end }
  });

  return {
    date: start,
    branch: branchId,
    openingBalance,
    inflow,
    outflow,
    closingBalance,
    reconciliationStatus: reconciliation?.status || "NOT_RECONCILED",
    difference: reconciliation?.difference || 0,
    transactionsCount: ledgerEntries.length
  };
};
