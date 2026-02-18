const { collectRepayment } = require("../services/repayment.service.js");

exports.collectRepaymentController = async (req, res) => {
  try {
    const repayment = await collectRepayment(
      req.params.loanId,
      req.body.amount,
      req.user.id
    );
    res.status(201).json(repayment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
