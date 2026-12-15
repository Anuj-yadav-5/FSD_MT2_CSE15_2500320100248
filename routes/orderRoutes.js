const express = require("express");
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");
const router = express.Router();

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/orders - create an order from the user's cart and reduce stock
router.post("/", async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId || !String(userId).trim()) return res.status(400).json({ message: "userId is required" });

        const cart = await Cart.findOne({ userId }).populate("items.product");
        if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Shopping cart is empty" });

        for (const item of cart.items) {
            if (!item.product) return res.status(404).json({ message: "A product in the cart no longer exists" });
            if (item.product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${item.product.productName}` });
            }
        }

        const orderItems = cart.items.map((item) => ({
            product: item.product._id,
            productName: item.product.productName,
            quantity: item.quantity,
            price: item.product.price
        }));
        const totalAmount = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);

        for (const item of cart.items) {
            await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
        }

        const order = await Order.create({ userId, items: orderItems, totalAmount });
        cart.items = [];
        await cart.save();

        return res.status(201).json({ message: "Order placed successfully", order });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// GET /api/orders - retrieve all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        return res.status(200).json({ count: orders.length, orders });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// GET /api/orders/:id - retrieve order by ID
router.get("/:id", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid order ID" });
        const order = await Order.findById(req.params.id).populate("items.product");
        if (!order) return res.status(404).json({ message: "Order not found" });
        return res.status(200).json(order);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// PUT /api/orders/:id/status - update order status
router.put("/:id/status", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid order ID" });
        const allowedStatuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
        if (!allowedStatuses.includes(req.body.status)) {
            return res.status(400).json({ message: "Provide a valid order status", allowedStatuses });
        }
        const order = await Order.findByIdAndUpdate(
            req.params.id, { status: req.body.status }, { new: true, runValidators: true }
        );
        if (!order) return res.status(404).json({ message: "Order not found" });
        return res.status(200).json({ message: "Order status updated", order });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

module.exports = router;
