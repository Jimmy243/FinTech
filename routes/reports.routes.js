const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  portfolioSummaryController,
  parController,
  agingController
} = require("../controllers/reports.controller.js");

const router = express.Router();

router.get(
  "/portfolio",
  authenticate,
  authorize(["viewReports"]),
  portfolioSummaryController
);

router.get(
  "/par/:days",
  authenticate,
  authorize(["viewReports"]),
  parController
);

router.get(
  "/aging",
  authenticate,
  authorize(["viewReports"]),
  agingController
);

module.exports = router;
