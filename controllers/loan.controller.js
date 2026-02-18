const {
  applyForLoan,
  approveLoan,
  disburseLoan
} = require("../services/loan.service.js");

exports.applyLoanController = async (req, res) => {
  try {
    const loan = await applyForLoan(
      req.body.clientId,
      req.body.productId,
      req.body.amount,
      req.user.branch
    );
    res.status(201).json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.approveLoanController = async (req, res) => {
  try {
    const loan = await approveLoan(
      req.params.id,
      req.user.id,
      req.body.approvedAmount
    );
    res.json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.disburseLoanController = async (req, res) => {
  try {
    const loan = await disburseLoan(req.params.id, req.user.id);
    res.json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
