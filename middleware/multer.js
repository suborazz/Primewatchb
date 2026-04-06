const multer = require("multer");
const path = require("path");

// Configure storage to save files directly to your server
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Set the destination folder on your server
    // This path should point to your cPanel upload directory
    const uploadPath = path.join(process.cwd(), "public/uploads/products");
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // Create a unique filename
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// This setup allows multiple images to be uploaded via req.files
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // optional: limit files to 5MB each
  },
  fileFilter: function (req, file, cb) {
    // Validate file types
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"), false);
    }
  },
});

module.exports = upload;