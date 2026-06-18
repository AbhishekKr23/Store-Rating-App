const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getStores,
    submitRating,
    updateRating
} = require("../controllers/userController");

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("USER"),
  getStores
);

router.post(
  "/rating",
  authMiddleware,
  roleMiddleware("USER"),
  submitRating
);

router.put(
  "/rating",
  authMiddleware,
  roleMiddleware("USER"),
  updateRating
);

module.exports = router;