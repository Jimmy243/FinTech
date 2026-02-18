const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const { collectRepaymentController } = require("../controllers/repayment.controller.js");

const router = express.Router();

router.post(
  "/:loanId",
  authenticate,
  authorize(["collectRepayment"]),
  collectRepaymentController
);

module.exports = router;
