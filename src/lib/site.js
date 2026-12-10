// One place for everything about the business. Change these and the whole site updates.
export const site = {
  name: "Pokharwala", // "the one from the pond" (pokhar = pond)
  tagline: "Pearls from the ponds of Mithila",
  description:
    "Farm-direct phool makhana from Mithila, Bihar. Raw grades, roasted flavours, kitchen packs and bulk supply, packed fresh and delivered across India.",
  origin: "Mithila, Bihar",

  // Contact details shown on the site. Fill these in before going live.
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "", // digits only with country code, e.g. 919876543210
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  address: process.env.NEXT_PUBLIC_ADDRESS || "Madhubani district, Bihar, India",

  // Shown in the footer and on product pages only when set.
  fssai: process.env.NEXT_PUBLIC_FSSAI || "",
  gstin: process.env.NEXT_PUBLIC_GSTIN || "",

  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100",
};

export const shipping = {
  fee: 49, // rupees, charged below the free-shipping threshold
  freeAbove: 499, // rupees
  dispatchDays: "1-2 working days",
  deliveryDays: "4-8 working days",
};

// Cash on delivery limits, to keep fake and risky orders down.
export const cod = {
  maxOrder: 15000, // rupees; larger orders go through the wholesale enquiry
  maxOrdersPerPhonePerDay: 3,
};

export const categories = [
  {
    id: "raw",
    name: "Raw Phool Makhana",
    blurb: "Sun-dried, hand-sorted fox nuts graded by size. Roast them your way.",
  },
  {
    id: "roasted",
    name: "Roasted & Flavoured",
    blurb: "Slow-roasted, never fried. Ready-to-eat snack packs.",
  },
  {
    id: "kitchen",
    name: "Kitchen & Kheer",
    blurb: "Makhana powder, kheer cuts and mixes for everyday cooking.",
  },
  {
    id: "gifting",
    name: "Gift Boxes",
    blurb: "Festive hampers and tasting sets from Mithila.",
  },
  {
    id: "bulk",
    name: "Bulk Packs",
    blurb: "5 kg and 10 kg sacks for shops, caterers and large families.",
  },
];

export const indianStates = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];
