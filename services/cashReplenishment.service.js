const CashReplenishment = require("../models/CashReplenishment.js");
const Branch = require("../models/Branch.js");

exports.requestReplenishment = async (branchId, amount, userId, note) => {
  return CashReplenishment.create({
    branch: branchId,
    amount,
    requestedBy: userId,
    note
  });
};

exports.approveReplenishment = async (id, approverId) => {
  const request = await CashReplenishment.findById(id);
  if (!request || request.status !== "PENDING") {
    throw new Error("Invalid replenishment request");
  }

  const branch = await Branch.findById(request.branch);

  branch.currentCashBalance += request.amount;
  await branch.save();

  request.status = "APPROVED";
  request.approvedBy = approverId;
  await request.save();

  return request;
};
