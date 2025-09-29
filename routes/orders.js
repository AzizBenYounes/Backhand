const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// POST: create new order
router.post("/", async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = new Order({ items, total });
    await newOrder.save();

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
