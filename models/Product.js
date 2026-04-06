const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },      // Public visible price
    buyPrice: { type: Number, required: true },   // Admin-only cost price
    
    // Product type field
    productType: { 
      type: String, 
      required: true, 
      enum: ['watch', 'gadget', 'accessory'],  // Add more types as needed
      default: 'watch'
    },

    imageUrls: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],

    videoUrl: {
      url: { type: String },
      public_id: { type: String }
    },

    brand: { type: String },
    forWhom: { type: String },
    quality: { type: String }, // Can be used as Grade (e.g., 7A, Master Copy, 1:1)
    model: { type: String },
    weight: { type: String },
    caseSize: { type: String },
    
    // Watch Grade details ⌚
    movement: { type: String }, // e.g., Automatic (Miyota/Swiss), Quartz
    glass: { type: String },    // e.g., Sapphire Crystal, Mineral Glass
    bezel: { type: String },    // e.g., Ceramic, Stainless Steel
    
    features: [{ type: String }],

    packaging: {
      basicBoxFree: { type: Boolean, default: false },
      originalAvailable: { type: Boolean, default: false },
      extraCharge: { type: Number },
    },

    codAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);