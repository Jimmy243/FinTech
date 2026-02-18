const express = require("express");
const router = express.Router();

const {adjustCash} = require("../controllers/manualCashAdjustment.controller");
const {authenticate} = require("../middlewares/auth.middleware");
const {authorize} = require("../middlewares/role.middleware");

router.post(
  "/",
  authenticate,
  authorize("adjust_branch_cash"),
  adjustCash
);

module.exports = router;
