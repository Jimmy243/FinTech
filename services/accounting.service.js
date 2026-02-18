const Account = require("../models/Account.js");
const LedgerEntry = require("../models/LedgerEntry.js");
const Transaction = require("../models/Transaction.js");
const Branch = require("../models/Branch.js");

exports.postTransaction = async ({
  type,
  amount,
  debitAccount,
  creditAccount,
  referenceId,
  userId
}) => {
  if (amount <= 0) throw new Error("Invalid amount");

  const transaction = await Transaction.create({
    type,
    amount,
    referenceId,
    createdBy: userId
  });

  const debit = await Account.findById(debitAccount);
  const credit = await Account.findById(creditAccount);

  if (!debit || !credit)
    throw new Error("Invalid accounts");

  debit.balance += amount;
  credit.balance -= amount;

  await debit.save();
  await credit.save();

  await LedgerEntry.insertMany([
    {
      account: debit._id,
      transaction: transaction._id,
      debit: amount
    },
    {
      account: credit._id,
      transaction: transaction._id,
      credit: amount
    }
  ]);

  return transaction;
};
