const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware.js");
const { authorize } = require("../middlewares/role.middleware.js");
const {
  createClientController,
  getClientsController,
  submitKYCController,
  verifyKYCController
} = require("../controllers/client.controller.js");

const router = express.Router();

router.post(
  "/create",
  authenticate,
  authorize(["createClient"]),
  createClientController
);

router.get(
  "/",
  authenticate,
  authorize(["viewClient"]),
  getClientsController
);

router.post(
  "/:clientId/kyc",
  authenticate,
  authorize(["createClient"]),
  submitKYCController
);

router.patch(
  "/kyc/:kycId/verify",
  authenticate,
  authorize(["verifyKYC"]),
  verifyKYCController
);

module.exports = router;
