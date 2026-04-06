const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { protectAdmin, protectUser } = require("../middleware/authMiddleware");

// CREATE ORDER (COD OR PREPAID) 🛒
router.post("/create", async (req, res) => {
  const { customer, items, totalAmount, paymentMethod, paymentId, userId } = req.body;
  
  try {
    const newOrder = await Order.create({
      customer,
      userId: userId || null, // Map ownership
      items,
      totalAmount,
      paymentMethod,
      paymentId: paymentId || null,
    });

    res.status(201).json({ success: true, order: newOrder });
  } catch (error) {
    console.error("Order Creation Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET USER ORDERS LIST 📋
router.get("/user/:userId", protectUser, async (req, res) => {
  try {
    // IDOR Protection: Verify ownership 🛡️
    if (req.user.id !== req.params.userId) {
      return res.status(403).json({ success: false, message: "Access Denied: Unauthorized to view these orders" });
    }

    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET SINGLE ORDER FOR TRACKING 📦
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET ALL ORDERS FOR ADMIN VIEW 📋
router.get("/", protectAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE ORDER STATUS (Pending ➡️ Shipped) 🚦
router.put("/:id/status", protectAdmin, async (req, res) => {
  const { status } = req.body;
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json({ success: true, order: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
