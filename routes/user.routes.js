const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  createUserController,
  getUsersController
} = require("../controllers/user.controller.js");

const router = express.Router();

router.post("/create", authenticate, authorize(["createUser"]), createUserController);

router.get("/", authenticate, authorize(["viewUser"]), getUsersController);

module.exports = router;
