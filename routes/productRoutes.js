const express = require("express");
const {
  createProduct,
  getAllProducts,
  getAllProductsForAdmin,
  getProductById,
  deleteProduct,
} = require("../controllers/productController");

const { protectAdmin } = require("../middleware/authMiddleware");
const upload = require("../middleware/multer");

const router = express.Router();

// 🟢 Public route: Get products (no buyPrice)
router.get("/", getAllProducts);

// 🛡️ Admin route: Get all products (including buyPrice)
router.get("/admin", protectAdmin, getAllProductsForAdmin);

// 🟡 Add new product (admin only)
router.post("/", protectAdmin, upload.array("images", 5), createProduct);

// 🔍 Get product by ID
router.get("/:id", getProductById);

// ❌ Delete product by ID (admin only)
router.delete("/:id", protectAdmin, deleteProduct);

module.exports = router;
