const Product = require("../models/Product");
const { getImageUrl, getServerPath, ensureUploadDirExists } = require("../utils/fileUtils");

// Create a new product
const createProduct = async (req, res) => {
  try {
    // Ensure upload directory exists
    ensureUploadDirExists();
    
    const {
      name,
      description,
      price,
      buyPrice,
      brand,
      forWhom,
      quality,
      model,
      weight,
      caseSize,
      codAvailable,
      features,
      productType, // ✅ ADDED productType here
      movement,    // ⌚ Watch specs
      glass,
      bezel,
    } = req.body;

    const files = req.files;
    if (!files || files.length < 3) {
      return res.status(400).json({ message: "Please upload at least 3 images" });
    }

    // Validate productType (optional but recommended)
    const validProductTypes = ['watch', 'gadget', 'accessory'];
    if (productType && !validProductTypes.includes(productType)) {
      return res.status(400).json({ 
        message: "Invalid product type", 
        validTypes: validProductTypes 
      });
    }

    // Process uploaded files
    const imageUrls = files.map((file) => ({
      url: getImageUrl(file.filename),
      public_id: file.filename, // Using filename as public_id
    }));

    const featureArray = Array.isArray(features)
      ? features
      : features?.split(",").map((f) => f.trim());

    const packaging = {
      basicBoxFree: req.body["packaging.basicBoxFree"] === "true",
      originalAvailable: req.body["packaging.originalAvailable"] === "true",
      extraCharge: req.body["packaging.extraCharge"]
        ? parseInt(req.body["packaging.extraCharge"])
        : undefined,
    };

    const product = new Product({
      name,
      description,
      price,
      buyPrice,
      productType: productType || 'watch', // ✅ ADDED with default value
      imageUrls,
      brand,
      forWhom,
      quality,
      model,
      weight,
      caseSize,
      movement,
      glass,
      bezel,
      features: featureArray,
      codAvailable: codAvailable === "true",
      packaging,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
    console.error("Error creating product:", err);
  }
};

// 🟡 Public: Get all products (no buyPrice)
// 🟡 Public: Get all products (Supports Filtering)
const getAllProducts = async (req, res) => {
  try {
    const { type, brand, minPrice, maxPrice, sort } = req.query;
    let query = {};

    if (type) query.productType = type;
    if (brand) query.brand = new RegExp(brand, "i"); // Case-insensitive
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 }; // Default
    if (sort === "price-asc") sortOption = { price: 1 };
    if (sort === "price-desc") sortOption = { price: -1 };

    const products = await Product.find(query).select("-buyPrice").sort(sortOption);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products", error: err.message });
  }
};

// 🟢 Admin: Get all products with buyPrice
const getAllProductsForAdmin = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products for admin" });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error fetching product" });
  }
};

// ❌ Delete product and its images from server
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const fs = require("fs");

    // Delete each image from server
    for (const img of product.imageUrls) {
      if (img.public_id) {
        const filePath = getServerPath(img.public_id);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product and images deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product", error: err.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  getAllProductsForAdmin,
};