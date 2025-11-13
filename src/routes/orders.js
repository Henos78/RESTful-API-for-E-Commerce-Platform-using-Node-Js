const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require("../controllers/orderController");
const { authenticate, requireAdmin } = require('../middlewares/authMiddleware');

// Only authenticated users with "User" role can place orders
router.post("/", authenticate, requireAdmin("User"), createOrder);

//  Get all orders for the current user
router.get("/", authenticate, getMyOrders);

module.exports = router;