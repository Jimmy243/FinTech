const savingsService = require("../services/savings.service");

/**
 * Create savings account
 */
exports.createSavings = async (req, res) => {
  try {
    const savings = await savingsService.createSavingsAccount(req.body);
    res.status(201).json(savings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Deposit
 */
exports.deposit = async (req, res) => {
  try {
    const result = await savingsService.deposit({
      savingsId: req.params.id,
      amount: req.body.amount,
      user: req.user
    });

    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Withdraw
 */
exports.withdraw = async (req, res) => {
  try {
    const result = await savingsService.withdraw({
      savingsId: req.params.id,
      amount: req.body.amount,
      user: req.user
    });

    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
