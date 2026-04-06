const path = require("path");
const fs = require("fs");

// Function to generate URL path for uploaded images
const getImageUrl = (filename) => {
  // Adjust this path to match your server's URL structure
  return `/uploads/products/${filename}`;
};

// Function to get the full server path
const getServerPath = (filename) => {
  return path.join(process.cwd(), "public/uploads/products", filename);
};

// Ensure upload directory exists
const ensureUploadDirExists = () => {
  const uploadDir = path.join(process.cwd(), "public/uploads/products");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
};

module.exports = {
  getImageUrl,
  getServerPath,
  ensureUploadDirExists,
};