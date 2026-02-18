const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  applyLoanController,
  approveLoanController,
  disburseLoanController
} = require("../controllers/loan.controller.js");

const router = express.Router();

router.post(
  "/apply",
  authenticate,
  authorize(["applyLoan"]),
  applyLoanController
);

router.patch(
  "/:id/approve",
  authenticate,
  authorize(["approveLoan"]),
  approveLoanController
);

router.patch(
  "/:id/disburse",
  authenticate,
  authorize(["disburseLoan"]),
  disburseLoanController
);

module.exports = router;
