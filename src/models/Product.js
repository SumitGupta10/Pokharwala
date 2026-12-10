import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true },
    label: { type: String, required: true },
    grams: { type: Number, required: true },
    price: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    grade: String,
    category: { type: String, required: true, index: true },
    tone: { type: String, default: "pond" },
    badge: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    short: String,
    description: String,
    highlights: [String],
    image: { type: String, default: "" }, // optional photo URL; the pack illustration is used when empty
    variants: { type: [VariantSchema], required: true },
    inStock: { type: Boolean, default: true },
    sort: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
