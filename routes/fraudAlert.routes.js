const express = require("express");
const router = express.Router();

const {updateAlertStatus, getOpenAlerts} = require("../controllers/fraudAlert.controller");
const {authenticate} = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");

router.get(
  "/",
  authenticate,
  authorize("view_fraud_alerts"),
  getOpenAlerts
);

router.patch(
  "/:id/status",
  authenticate,
  authorize("manage_fraud_alerts"),
  updateAlertStatus
);

module.exports = router;
