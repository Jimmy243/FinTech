// import SavingsAccount from "../models/SavingsAccount.js";
// import SavingsTransaction from "../models/SavingsTransaction.js";
// import { checkBranchCashLimit } from "./branch.service.js";
// import { postTransaction } from "./accounting.service.js";

// export const depositSavings = async (
//   accountId,
//   amount,
//   userId
// ) => {
//   if (amount <= 0) throw new Error("Invalid deposit");

//   const account = await SavingsAccount.findById(accountId);
//   if (!account || account.status !== "ACTIVE")
//     throw new Error("Account not active");

//   account.balance += amount;
//   await account.save();

//   await SavingsTransaction.create({
//     savingsAccount: accountId,
//     type: "DEPOSIT",
//     amount,
//     performedBy: userId
//   });

//   // Accounting: Debit Cash, Credit Savings Liability
//   await postTransaction({
//     type: "SAVINGS_DEPOSIT",
//     amount,
//     debitAccount: "BRANCH_CASH_ACCOUNT_ID",
//     creditAccount: "SAVINGS_LIABILITY_ACCOUNT_ID",
//     referenceId: accountId,
//     userId
//   });

//   return account;
// };





// export const withdrawSavings = async (
//   accountId,
//   amount,
//   userId
// ) => {
//   if (amount <= 0) throw new Error("Invalid withdrawal");

//   const account = await SavingsAccount.findById(accountId);
//   if (!account || account.status !== "ACTIVE")
//     throw new Error("Account not active");

//   if (account.balance < amount)
//     throw new Error("Insufficient balance");

//   await checkBranchCashLimit(account.branch, amount);

//   account.balance -= amount;
//   await account.save();

//   await SavingsTransaction.create({
//     savingsAccount: accountId,
//     type: "WITHDRAWAL",
//     amount,
//     performedBy: userId
//   });

//   // Accounting: Debit Savings Liability, Credit Cash
//   await postTransaction({
//     type: "SAVINGS_WITHDRAWAL",
//     amount,
//     debitAccount: "SAVINGS_LIABILITY_ACCOUNT_ID",
//     creditAccount: "BRANCH_CASH_ACCOUNT_ID",
//     referenceId: accountId,
//     userId
//   });

//   return account;
// };


const Savings = require("../models/Savings");
const SavingsTransaction = require("../models/SavingsTransaction");
const {
 ensureSufficientCash,
  recordCashMovement
} = require("./branchCash.service.js");
/**
 * Create savings account
 */
exports.createSavingsAccount = async ({
  client,
  branch,
  accountType,
  lockedUntil
}) => {
  if (accountType === "fixed" && !lockedUntil) {
    throw new Error("Fixed savings must have a lockedUntil date");
  }

  return Savings.create({
    client,
    branch,
    accountType,
    lockedUntil: accountType === "fixed" ? lockedUntil : null
  });
};

/**
 * Deposit to savings
 */
exports.deposit = async ({ savingsId, amount, user }) => {
  const savings = await Savings.findById(savingsId);

  if (!savings || !savings.isActive) {
    throw new Error("Savings account not active");
  }

  savings.balance += amount;

  await recordCashMovement({
  branch: savings.branch,
  type: "INFLOW",
  amount,
  source: "SAVINGS_DEPOSIT",
  referenceId: savings._id,
  performedBy: { _id: userId },
});

  await SavingsTransaction.create({
    savingsAccount: savings._id,
    client: savings.client,
    branch: savings.branch,
    type: "DEPOSIT",
    amount,
    performedBy: user._id
  });

  return savings.save();
};

/**
 * Withdraw from savings
 */
exports.withdraw = async ({ savingsId, amount, user }) => {
  const savings = await Savings.findById(savingsId);

  if (!savings) {
    throw new Error("Savings account not found");
  }

  if (
    savings.accountType === "fixed" &&
    savings.lockedUntil &&
    savings.lockedUntil > new Date()
  ) {
    throw new Error("Fixed savings cannot be withdrawn before maturity");
  }

  if (amount > savings.balance) {
    throw new Error("Insufficient balance");
  }

  savings.balance -= amount;
  
  await ensureSufficientCash(savings.branch, amount);

await recordCashMovement({
  branch: savings.branch,
  type: "OUTFLOW",
  amount,
  source: "SAVINGS_WITHDRAWAL",
  referenceId: savings._id,
  performedBy: { _id: userId },
});

  await SavingsTransaction.create({
    savingsAccount: savings._id,
    client: savings.client,
    branch: savings.branch,
    type: "WITHDRAWAL",
    amount,
    performedBy: user._id
  });

  return savings.save();
};

