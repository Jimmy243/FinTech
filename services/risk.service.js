const Collateral = require("../models/Collateral.js");
const Guarantor = require("../models/Guarantor.js");
const LoanProduct = require("../models/LoanProduct.js");

exports.validateLoanRisk = async (loan) => {
  const product = await LoanProduct.findById(loan.loanProduct);

  if (!product) throw new Error("Loan product not found");

  // Collateral requirement
  if (product.requiresCollateral) {
    const collateralCount = await Collateral.countDocuments({
      loan: loan._id,
      isVerified: true
    });

    if (collateralCount === 0)
      throw new Error("Collateral required but not provided");
  }

  // Guarantor requirement
  if (product.requiresGuarantor) {
    const guarantorCount = await Guarantor.countDocuments({
      loan: loan._id,
      isVerified: true
    });

    if (guarantorCount < product.minGuarantors)
      throw new Error("Insufficient guarantors");
  }

  return true;
};
