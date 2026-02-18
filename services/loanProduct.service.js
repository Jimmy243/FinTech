const LoanProduct = require("../models/LoanProduct.js");

exports.createLoanProduct = async (data) => {
  return LoanProduct.create(data);
};

exports.getLoanProducts = async () => {
  return LoanProduct.find({ isActive: true });
};

exports.updateLoanProduct = async (id, data) => {
  const product = await LoanProduct.findByIdAndUpdate(id, data, {
    new: true
  });

  if (!product) throw new Error("Loan product not found");
  return product;
};

exports.deactivateLoanProduct = async (id) => {
  const product = await LoanProduct.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!product) throw new Error("Loan product not found");
  return product;
};
