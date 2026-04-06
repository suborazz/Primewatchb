const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path"); // Add this import
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes"); // Added Auth Routes
const leadRoutes = require("./routes/leadRoutes"); // Added Lead Routes

dotenv.config();
const app = express();

// Security Guards 🛡️
app.use(helmet({ contentSecurityPolicy: false })); // Keeps images loading safely while securing headers

// Rate Limiting (DDoS protection)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: { message: "Too many requests from this IP, please try again after 15 minutes" }
});
app.use("/api", apiLimiter);

const allowedOrigins = [
  "http://localhost:5173",
  "https://primewatch.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

connectDB();

app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes); // Mounted auth route 
app.use("/api/leads", leadRoutes); // Support Admin Leads view
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send("<h1>Hello! Node.js app is running 🚀</h1>");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));