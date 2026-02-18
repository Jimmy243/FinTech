const express = require("express");
const router = express.Router();

const {
    createSavings,
    deposit,
    withdraw
} = require("../controllers/savings.controller");
const {authenticate} = require("../middlewares/auth.middleware");
const {authorize} = require("../middlewares/role.middleware");

router.post(
  "/",
  authenticate,
  authorize("create_savings"),
  createSavings
);

router.post(
  "/:id/deposit",
  authenticate,
  authorize("deposit_savings"),
  deposit
);

router.post(
  "/:id/withdraw",
  authenticate,
  authorize("withdraw_savings"),
  withdraw
);

module.exports = router;
