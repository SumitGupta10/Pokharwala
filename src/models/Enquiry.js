import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["wholesale", "contact"], default: "contact" },
    name: String,
    phone: String,
    email: String,
    business: String,
    city: String,
    quantity: String,
    // Wholesale quote requests only.
    street: String,
    state: String,
    pincode: String,
    grade: String,
    neededBy: String,
    message: String,
    handled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
