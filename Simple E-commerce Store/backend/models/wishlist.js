const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
    productId: String,
    name: String,
    price: Number,
    image: String
});

module.exports = mongoose.model("Wishlist", wishlistSchema);