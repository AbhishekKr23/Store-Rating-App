const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const requestValidator = require("../middleware/requestValidator");

const {
  dashboard,
  createUser,
  createStore,
  getUsers,
  getStores,
  getUserById,
  getStoreOwners,
} = require("../controllers/adminController");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  dashboard
);

router.post(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  requestValidator(["name", "email", "address", "password", "role"]),
  createUser
);

router.post(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  requestValidator(["name", "email", "address", "ownerId"]),
  createStore
);

router.get(
  "/store-owners",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getStoreOwners
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUsers
);

router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserById
);

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getStores
);

module.exports = router;