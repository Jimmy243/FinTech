const {
  createBranch,
  getBranches,
  updateBranch,
  deactivateBranch
} = require("../services/branch.service.js");

exports.createBranchController = async (req, res) => {
  try {
    const branch = await createBranch(req.body);
    res.status(201).json(branch);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getBranchesController = async (req, res) => {
  const branches = await getBranches();
  res.json(branches);
};

exports.updateBranchController = async (req, res) => {
  try {
    const branch = await updateBranch(req.params.id, req.body);
    res.json(branch);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.deactivateBranchController = async (req, res) => {
  try {
    const branch = await deactivateBranch(req.params.id);
    res.json(branch);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
