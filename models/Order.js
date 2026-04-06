const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: { type: String, required: true },
      whatsapp: { type: String, required: true },
      address: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Connected Account
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        name: { type: String, required: true }, // Backup descriptive name
        price: { type: Number, required: true },
      }
    ],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["cod", "prepaid"], required: true },
    paymentId: { type: String }, // Razorpay Payment ID if prepaid
    status: { 
      type: String, 
      enum: ["Pending", "Dispatched", "Delivered", "Cancelled"], 
      default: "Pending" 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
