const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");

// ➕ ADD TO WISHLIST
router.post("/", async (req, res) => {
    const item = new Wishlist(req.body);
    await item.save();
    res.json(item);
});

// 📥 GET WISHLIST
router.get("/", async (req, res) => {
    const items = await Wishlist.find();
    res.json(items);
});

// ❌ REMOVE FROM WISHLIST
router.delete("/:id", async (req, res) => {
    await Wishlist.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed from wishlist" });
});

module.exports = router;