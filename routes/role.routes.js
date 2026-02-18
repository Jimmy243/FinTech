const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  createRoleController,
  getRolesController
} = require("../controllers/role.controller.js");

const router = express.Router();

router.post("/create", authenticate, authorize(["createRole"]), createRoleController);
router.get("/", authenticate, authorize(["createRole"]), getRolesController);

module.exports = router;
