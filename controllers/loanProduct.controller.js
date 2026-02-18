const {
  createLoanProduct,
  getLoanProducts,
  updateLoanProduct,
  deactivateLoanProduct
} = require("../services/loanProduct.service.js");

exports.createLoanProductController = async (req, res) => {
  try {
    const product = await createLoanProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getLoanProductsController = async (req, res) => {
  const products = await getLoanProducts();
  res.json(products);
};

exports.updateLoanProductController = async (req, res) => {
  try {
    const product = await updateLoanProduct(req.params.id, req.body);
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.deactivateLoanProductController = async (req, res) => {
  try {
    const product = await deactivateLoanProduct(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
