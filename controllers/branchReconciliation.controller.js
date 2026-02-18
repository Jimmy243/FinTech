const service = require("../services/branchReconciliation.service");

exports.reconcile = async (req, res) => {
  try {
    const result = await service.reconcileBranchCash({
      branch: req.body.branch,
      physicalCashCounted: req.body.physicalCashCounted,
      note: req.body.note,
      user: req.user
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
