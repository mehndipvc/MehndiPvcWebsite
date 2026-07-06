const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  checkout,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/checkout", protect, checkout);

router.get("/my-orders", protect, getMyOrders);

// Admin
router.get("/", protect, getAllOrders);

router.put("/:id/status", protect, updateOrderStatus);

module.exports = router;
