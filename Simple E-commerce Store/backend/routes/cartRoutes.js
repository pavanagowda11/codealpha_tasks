const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");


// ➕ ADD TO CART
router.post("/", async (req, res) => {
    const item = new Cart(req.body);
    await item.save();
    res.json(item);
});


// 📥 GET CART ITEMS
router.get("/", async (req, res) => {
    const cart = await Cart.find();
    res.json(cart);
});


// ❌ REMOVE ITEM FROM CART
router.delete("/:id", async (req, res) => {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
});

module.exports = router;