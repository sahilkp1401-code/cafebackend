import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// 1. Badhi products fetch karva mate
router.get("/all", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// 2. Navi product add karva mate
router.post("/add", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;
    const newProduct = new Product({ name, price, category, image });
    await newProduct.save();
    res.json({ message: "Product Added", product: newProduct });
  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

// 3. Product UPDATE karva mate 🔥 (New)
router.put("/update/:id", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, category, image },
      { new: true } // updated data return karva mate
    );
    res.json({ message: "Product Updated", product: updatedProduct });
  } catch (err) {
    res.status(500).json({ message: "Error updating product" });
  }
});

// 4. Product DELETE karva mate 🔥 (New)
router.delete("/delete/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

export default router;