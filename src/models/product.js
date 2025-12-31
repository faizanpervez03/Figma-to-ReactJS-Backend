import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, default: 0 },
    description: { type: String, default: "" },
    category: { type: String, default: "" },
    countInStock: { type: Number, default: 0 },
    image: { type: String, default: null },
    externalId: { type: String },
  },
  { timestamps: true }
);

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
