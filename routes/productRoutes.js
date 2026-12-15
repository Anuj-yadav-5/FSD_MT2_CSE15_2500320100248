const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/products - add product
router.post("/", async (req, res) => {
    try {
        const { productName, category, price, stock, description } = req.body;
        if (!productName || !category) {
            return res.status(400).json({ message: "Product name and category are required" });
        }
        if (price === undefined || Number(price) <= 0 || !Number.isFinite(Number(price))) {
            return res.status(400).json({ message: "Price must be greater than zero" });
        }
        if (stock === undefined || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({ message: "Stock must be a non-negative integer" });
        }

        const product = await Product.create({ productName, category, price, stock, description });
        return res.status(201).json({ message: "Product added successfully", product });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// GET /api/products - retrieve all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        return res.status(200).json({ count: products.length, products });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// GET /api/products/:id - retrieve product by ID
router.get("/:id", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid product ID" });
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// PUT /api/products/:id - update product
router.put("/:id", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid product ID" });
        const allowed = ["productName", "category", "price", "stock", "description"];
        const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
        if (!Object.keys(updates).length) return res.status(400).json({ message: "Provide at least one valid field to update" });
        if (updates.productName !== undefined && !String(updates.productName).trim()) return res.status(400).json({ message: "Product name cannot be empty" });
        if (updates.category !== undefined && !String(updates.category).trim()) return res.status(400).json({ message: "Category cannot be empty" });
        if (updates.price !== undefined && (!Number.isFinite(Number(updates.price)) || Number(updates.price) <= 0)) return res.status(400).json({ message: "Price must be greater than zero" });
        if (updates.stock !== undefined && (!Number.isInteger(Number(updates.stock)) || Number(updates.stock) < 0)) return res.status(400).json({ message: "Stock must be a non-negative integer" });

        const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
        if (!product) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ message: "Product updated successfully", product });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// DELETE /api/products/:id - delete product
router.delete("/:id", async (req, res) => {
    try {
        if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid product ID" });
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ message: "Product deleted successfully", product });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

module.exports = router;
