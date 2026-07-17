const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    items: [
        {
            productId: String,
            name: String,
            price: Number,
            qty: Number
        }
    ],
    totalAmount: Number,
    address: String,
    phone: String,
    status: {
        type: String,
        default: "Placed"
    }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);