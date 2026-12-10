import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
  {
    slug: String,
    sku: String,
    name: String,
    variantLabel: String,
    category: String,
    grams: Number,
    price: Number, // unit price in rupees at the time of order
    qty: Number,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    accessToken: { type: String, required: true }, // lets the buyer open their order page without logging in
    items: { type: [ItemSchema], required: true },
    subtotal: Number,
    shippingFee: Number,
    total: Number, // rupees, collected in cash on delivery

    customer: {
      name: String,
      phone: { type: String, index: true },
      email: String,
    },
    address: {
      line1: String,
      line2: String,
      landmark: String,
      city: String,
      state: String,
      pincode: String,
    },
    note: String,

    payment: {
      method: { type: String, enum: ["cod"], default: "cod" },
      // pending: cash not yet with us. received: courier has paid the cash over to us.
      status: { type: String, enum: ["pending", "received"], default: "pending" },
      receivedAt: Date,
    },

    status: {
      type: String,
      enum: ["confirmed", "packed", "shipped", "delivered", "cancelled"],
      default: "confirmed",
      index: true,
    },
    tracking: {
      courier: String,
      awb: String,
      url: String,
    },
    history: [{ status: String, at: Date, _id: false }],
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
