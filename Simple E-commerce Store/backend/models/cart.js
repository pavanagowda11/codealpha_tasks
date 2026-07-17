const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    productId: String,
    name: String,
    price: Number,
    image: String,
    qty: {
        type: Number,
        default: 1
    }
});

module.exports = mongoose.model("Cart", cartSchema);