const FraudAlert = require("../models/FraudAlert");
const BranchCashReconciliation = require("../models/BranchCashReconciliation");
/**
 * Rule: Repeated cash shortages
 */
exports.detectRepeatedCashShortage = async (branchId, cashierId) => {
  const recent = await BranchCashReconciliation.find({
    branch: branchId,
    cashier: cashierId,
    status: "SHORTAGE",
    createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
  });

  if (recent.length >= 3) {
    await FraudAlert.create({
      branch: branchId,
      user: cashierId,
      module: "CASH",
      ruleCode: "CASH_REPEAT_SHORTAGE",
      severity: "HIGH",
      description: "Cashier has multiple shortages within 7 days",
      metadata: { count: recent.length }
    });
  }
};
