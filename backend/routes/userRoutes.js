const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getProfile,
  updateAddress,
} = require("../controllers/userController");

router.get("/profile", protect, getProfile);

router.put("/address", protect, updateAddress);

module.exports = router;
