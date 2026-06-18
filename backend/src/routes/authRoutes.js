const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  changePassword
} = require("../controllers/authController");

const authMiddleware =
require("../middleware/authMiddleware");
const requestValidator = require("../middleware/requestValidator");

router.post("/signup", requestValidator(["name", "email", "address", "password"]), signup);

router.post("/login", requestValidator(["email", "password"]), login);

router.put(
  "/change-password",
  authMiddleware,
  requestValidator(["oldPassword", "newPassword"]),
  changePassword
);

module.exports = router;