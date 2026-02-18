const express = require("express");
const {
loginController
} = require("../controllers/auth.controller");

const router = express.Router();

router.post("/signin", loginController);

module.exports = router;
