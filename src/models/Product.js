import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  brand: { type: String, required: true }, // jaise JYSK, Otto
  brandLogo: { type: String }, 
  price: { type: Number, required: true },
  oldPrice: { type: Number }, // Discount dikhane ke liye purani price
  discountBadge: { type: String }, // jaise "-44%"
  imageUrl: { type: String, required: true }, // Product ki image
  affiliateUrl: { type: String, required: true }, // Aapka commission link
  category: { type: String, required: true }, // jaise Wohnzimmer
  status: { type: String, default: "Live" } // Live ya Draft
}, { timestamps: true });

// Agar model pehle se bana hai to wahi use karein, warna naya banayein
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;