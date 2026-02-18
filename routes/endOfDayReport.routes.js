const express = require("express");
const router = express.Router();

const {getEndOfDayReport} = require("../controllers/endOfDayReport.controller");
const {authenticate} = require("../middlewares/auth.middleware");
const {authorize} = require("../middlewares/role.middleware");

router.get(
  "/branch/:branchId",
  authenticate,
  authorize("view_end_of_day_report"),
  getEndOfDayReport
);

module.exports = router;
