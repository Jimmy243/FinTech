const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  createLoanProductController,
  getLoanProductsController,
  updateLoanProductController,
  deactivateLoanProductController
} = require("../controllers/loanProduct.controller.js");

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize(["manageLoanProduct"]),
  createLoanProductController
);

router.get(
  "/",
  authenticate,
  authorize(["viewLoanProduct"]),
  getLoanProductsController
);

router.put(
  "/:id",
  authenticate,
  authorize(["manageLoanProduct"]),
  updateLoanProductController
);

router.patch(
  "/:id/deactivate",
  authenticate,
  authorize(["manageLoanProduct"]),
  deactivateLoanProductController
);

module.exports = router;
