const express = require("express");
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const router = express.Router();

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/cart/:userId - view a user's cart
router.get("/:userId", async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.product");
        return res.status(200).json(cart || { userId: req.params.userId, items: [] });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// POST /api/cart/:userId/items - add item or increase quantity
router.post("/:userId/items", async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;
        if (!productId || !validId(productId)) return res.status(400).json({ message: "A valid productId is required" });
        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) return res.status(400).json({ message: "Quantity must be a positive integer" });

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });
        if (product.stock < Number(quantity)) return res.status(400).json({ message: "Insufficient product stock" });

        let cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) cart = new Cart({ userId: req.params.userId, items: [] });

        const item = cart.items.find((entry) => entry.product.toString() === productId);
        if (item) item.quantity += Number(quantity);
        else cart.items.push({ product: productId, quantity: Number(quantity) });

        const updatedCart = await cart.save();
        await updatedCart.populate("items.product");
        return res.status(200).json({ message: "Item added to cart", cart: updatedCart });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// PUT /api/cart/:userId/items/:productId - change item quantity
router.put("/:userId/items/:productId", async (req, res) => {
    try {
        const { quantity } = req.body;
        if (!validId(req.params.productId)) return res.status(400).json({ message: "Invalid product ID" });
        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) return res.status(400).json({ message: "Quantity must be a positive integer" });

        const product = await Product.findById(req.params.productId);
        if (!product) return res.status(404).json({ message: "Product not found" });
        if (product.stock < Number(quantity)) return res.status(400).json({ message: "Insufficient product stock" });

        const cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        const item = cart.items.find((entry) => entry.product.toString() === req.params.productId);
        if (!item) return res.status(404).json({ message: "Item not found in cart" });

        item.quantity = Number(quantity);
        await cart.save();
        await cart.populate("items.product");
        return res.status(200).json({ message: "Cart quantity updated", cart });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// DELETE /api/cart/:userId/items/:productId - remove one item
router.delete("/:userId/items/:productId", async (req, res) => {
    try {
        if (!validId(req.params.productId)) return res.status(400).json({ message: "Invalid product ID" });
        const cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        const oldLength = cart.items.length;
        cart.items = cart.items.filter((entry) => entry.product.toString() !== req.params.productId);
        if (cart.items.length === oldLength) return res.status(404).json({ message: "Item not found in cart" });
        await cart.save();
        await cart.populate("items.product");
        return res.status(200).json({ message: "Item removed from cart", cart });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// DELETE /api/cart/:userId - clear cart
router.delete("/:userId", async (req, res) => {
    try {
        const cart = await Cart.findOneAndUpdate(
            { userId: req.params.userId }, { $set: { items: [] } }, { new: true }
        ).populate("items.product");
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        return res.status(200).json({ message: "Cart cleared successfully", cart });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

module.exports = router;
