const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  createBranchController,
  getBranchesController,
  updateBranchController,
  deactivateBranchController
} = require("../controllers/branch.controller.js");

const router = express.Router();

router.post(
  "/create",
  authenticate,
  authorize(["manageBranch"]),
  createBranchController
);

router.get(
  "/",
  authenticate,
  authorize(["manageBranch"]),
  getBranchesController
);

router.put(
  "/:id",
  authenticate,
  authorize(["manageBranch"]),
  updateBranchController
);

router.patch(
  "/:id/deactivate",
  authenticate,
  authorize(["manageBranch"]),
  deactivateBranchController
);

module.exports = router;
