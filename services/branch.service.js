const Branch = require("../models/Branch.js");

exports.createBranch = async (data) => {
  const existing = await Branch.findOne({ code: data.code });
  if (existing) {
    throw new Error("Branch with this code already exists");
  }

  return Branch.create(data);
};

exports.getBranches = async () => {
  return Branch.find();
};

exports.updateBranch = async (id, data) => {
  const branch = await Branch.findByIdAndUpdate(id, data, {
    new: true
  });

  if (!branch) throw new Error("Branch not found");
  return branch;
};

exports.deactivateBranch = async (id) => {
  const branch = await Branch.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!branch) throw new Error("Branch not found");
  return branch;
};

exports.checkBranchCashLimit = async (branchId, amount) => {
  const branch = await Branch.findById(branchId);

  if (!branch) throw new Error("Branch not found");

  if (branch.cashLimit > 0 && amount > branch.cashLimit) {
    throw new Error("Branch cash limit exceeded");
  }
};
