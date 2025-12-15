const Product = require('../models/productModel');
const Category = require('../models/categoryModel');
const mongoose = require("mongoose");

// Create new product
const addProduct = async (req, res) => {
  try {
    const { name, description, price, categoryId } = req.body;

    // Check if product already exists
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res.status(409).json({ message: "Product already exists" });
    }

    // Validate category
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ message: "Invalid category ID" });
    }

    // Handle image upload
    const imageUrl = req.file ? req.file.filename : null;

    // Create new product
    const product = new Product({
      name,
      description,
      price,
      image: imageUrl,
      categoryId,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error("Add product error:", err);
    res.status(500).json({ message: "Failed to add product", error: err.message });
  }
};


// Get all products (optional: filter by category)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('categoryId', 'name')

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
};




// Update a product
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, categoryId } = req.body;
    let imageUrl = req.file ? req.file.filename : null;
    let updateFields = { name, description, price, categoryId, imageUrl };




    const updated = await Product.findByIdAndUpdate(req.params.id, updateFields, { new: true });
    if (!updated) return res.status(404).json({ message: 'Product not found' });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
};

// Delete a product
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
};
const filterProducts = async (req, res) => {
  try {
    const { search, category } = req.query;

    let filter = {};

    // 1️⃣ Name search (fuzzy, case-insensitive)
    if (search) {
      filter.name = { $regex: `.*${search}.*`, $options: "i" };
    }

    // 2️⃣ Category filter
    if (category) {
      if (!mongoose.Types.ObjectId.isValid(category)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      filter.categoryId = category; // mongoose will cast automatically
    }

    const products = await Product.find(filter).populate("categoryId", "name");

    res.json(products);
  } catch (err) {
    console.error("Filter products error:", err);
    res.status(500).json({ message: "Failed to fetch products", error: err.message });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  filterProducts,

};
