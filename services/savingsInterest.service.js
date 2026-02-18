const Savings = require("../models/Savings");

const INTEREST_RATES = {
  mandatory: 0.02,
  voluntary: 0.05,
  fixed: 0.08
};

/**
 * Apply interest to a savings account
 */
exports.applyInterest = async (savingsId) => {
  const savings = await Savings.findById(savingsId);

  if (!savings || !savings.isActive) return null;

  const rate = INTEREST_RATES[savings.accountType] || 0;

  const interest = savings.balance * rate;
  savings.balance += interest;

  return savings.save();
};

/**
 * Apply interest to all savings accounts
 * (Cron job ready)
 */
exports.applyInterestToAll = async () => {
  const savingsAccounts = await Savings.find({ isActive: true });

  for (const savings of savingsAccounts) {
    const rate = INTEREST_RATES[savings.accountType] || 0;
    savings.balance += savings.balance * rate;
    await savings.save();
  }
};
