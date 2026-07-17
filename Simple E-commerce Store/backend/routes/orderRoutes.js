const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// 🛒 PLACE ORDER
router.post("/", async (req, res) => {
    try {
        const order = new Order(req.body);
        await order.save();
        res.json({ message: "Order placed successfully", order });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📥 GET ALL ORDERS
router.get("/", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

// ❌ DELETE ORDER (optional)
router.delete("/:id", async (req, res) => {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
});

module.exports = router;