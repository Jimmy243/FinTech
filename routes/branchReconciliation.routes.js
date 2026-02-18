const express = require("express");
const router = express.Router();

const {reconcile} = require("../controllers/branchReconciliation.controller");
const {authenticate} = require("../middlewares/auth.middleware");
const {authorize} = require("../middlewares/role.middleware");

router.post(
  "/",
  authenticate,
  authorize("reconcile_branch_cash"),
  reconcile
);

module.exports = router;
