const service = require("../services/manualCashAdjustment.service");

exports.adjustCash = async (req, res) => {
  try {
    const adjustment = await service.adjustCash({
      branch: req.body.branch,
      type: req.body.type,
      amount: req.body.amount,
      reason: req.body.reason,
      note: req.body.note,
      user: req.user
    });

    res.status(201).json(adjustment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
