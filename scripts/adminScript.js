const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const createAdmin = async () => {
  const hashedPassword = await bcrypt.hash("Sonam@1809", 10);

  const admin = new Admin({
    email: "sonameshu@primewatch.com",
    password: hashedPassword,
  });

  await admin.save();
  console.log("Admin created");
  process.exit();
};

createAdmin();
