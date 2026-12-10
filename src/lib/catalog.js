// The product catalogue. This is the seed for MongoDB (`npm run seed`) and the
// fallback the storefront shows if the database is unreachable.
// Prices are in rupees and are starting values: edit them to match your costs.

const v = (sku, label, grams, price) => ({ sku, label, grams, price });

export const catalog = [
  // ---------- Raw phool makhana ----------
  {
    slug: "classic-phool-makhana-4-suta",
    name: "Classic Phool Makhana",
    grade: "4 Suta · Medium",
    category: "raw",
    tone: "leaf",
    badge: "Everyday pick",
    featured: true,
    short: "Medium-size puffs for daily roasting, namkeen and curries.",
    description:
      "Our everyday grade. Evenly popped, medium-size makhana (about 13-15 mm) that roasts crisp in a few minutes of ghee. Hand-sorted so you get clean white puffs with very little breakage.",
    highlights: ["Size about 13-15 mm", "Hand-sorted, low breakage", "Nothing added"],
    variants: [
      v("100g", "100 g", 100, 149),
      v("250g", "250 g", 250, 329),
      v("500g", "500 g", 500, 619),
      v("1kg", "1 kg", 1000, 1179),
    ],
  },
  {
    slug: "premium-phool-makhana-5-suta",
    name: "Premium Phool Makhana",
    grade: "5 Suta · Large",
    category: "raw",
    tone: "pond",
    badge: "Best seller grade",
    featured: true,
    short: "Large, round, bright white puffs. The grade most families ask for.",
    description:
      "Large puffs (about 16-18 mm) with a full, round pop and a light crunch. This is the grade traders call 5 Suta, and it is what we recommend for snacking and for guests.",
    highlights: ["Size about 16-18 mm", "Bright white, full pop", "Nothing added"],
    variants: [
      v("100g", "100 g", 100, 179),
      v("250g", "250 g", 250, 399),
      v("500g", "500 g", 500, 749),
      v("1kg", "1 kg", 1000, 1429),
    ],
  },
  {
    slug: "jumbo-phool-makhana-6-suta",
    name: "Jumbo Handpicked Makhana",
    grade: "6 Suta · Extra large",
    category: "raw",
    tone: "gold",
    badge: "Top grade",
    featured: true,
    short: "The biggest puffs of the harvest, picked one by one.",
    description:
      "Only a small share of every harvest pops this big. Jumbo makhana (19 mm and above) is picked by hand, so each pack is uniform, bold and ideal for gifting, export-style snacking and festive cooking.",
    highlights: ["Size 19 mm and above", "Picked by hand", "Nothing added"],
    variants: [
      v("100g", "100 g", 100, 219),
      v("250g", "250 g", 250, 499),
      v("500g", "500 g", 500, 949),
      v("1kg", "1 kg", 1000, 1799),
    ],
  },
  {
    slug: "family-mix-makhana",
    name: "Family Mix Makhana",
    grade: "Mixed sizes",
    category: "raw",
    tone: "clay",
    badge: "Value pack",
    short: "Mixed-size puffs at a friendly price for everyday use.",
    description:
      "A mix of medium and large puffs straight from sorting. Same pond, same freshness, just not size-graded, which is why it costs less. Great for kheer, raita, sabzi and home-roasted snacks.",
    highlights: ["Mixed 12-18 mm", "Best price per kilo", "Nothing added"],
    variants: [v("250g", "250 g", 250, 279), v("500g", "500 g", 500, 529), v("1kg", "1 kg", 1000, 999)],
  },

  // ---------- Roasted & flavoured ----------
  {
    slug: "roasted-makhana-desi-ghee",
    name: "Desi Ghee Roasted Makhana",
    grade: "Classic · Lightly salted",
    category: "roasted",
    tone: "gold",
    badge: "Classic",
    featured: true,
    short: "Slow-roasted in desi ghee with a pinch of salt. The original.",
    description:
      "The way makhana is eaten at home in Mithila: slow-roasted in desi ghee until it snaps, with just a pinch of salt.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-himalayan-salt-pepper",
    name: "Pink Salt & Pepper Makhana",
    grade: "Savoury · Mild",
    category: "roasted",
    tone: "lotus",
    featured: true,
    short: "Himalayan pink salt and cracked black pepper.",
    description:
      "A clean, simple seasoning of Himalayan pink salt and freshly cracked black pepper on slow-roasted makhana.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-peri-peri",
    name: "Peri Peri Makhana",
    grade: "Spicy · Hot",
    category: "roasted",
    tone: "chilli",
    badge: "Spicy",
    featured: true,
    short: "Smoky chilli heat with a tangy finish.",
    description: "Fiery peri peri seasoning with a tangy, smoky finish. For people who like their snack with a kick.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-cream-onion",
    name: "Cream & Onion Makhana",
    grade: "Savoury · Mild",
    category: "roasted",
    tone: "sage",
    short: "Creamy, herby and a favourite with children.",
    description: "A mild, creamy onion and herb seasoning. The flavour that disappears first from every tasting box.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-pudina",
    name: "Pudina Chatpata Makhana",
    grade: "Tangy · Medium",
    category: "roasted",
    tone: "mint",
    short: "Fresh mint with chaat masala tang.",
    description: "Cooling pudina, amchur and chaat masala on crisp roasted makhana. Tastes like evening chaat, without the oil.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-cheese-herbs",
    name: "Cheese & Herbs Makhana",
    grade: "Savoury · Mild",
    category: "roasted",
    tone: "amber",
    short: "Cheddar-style cheese with Italian herbs.",
    description: "A rich cheese seasoning with oregano and basil. A lighter swap for cheese balls and popcorn.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-tangy-tomato",
    name: "Tangy Tomato Makhana",
    grade: "Tangy · Mild",
    category: "roasted",
    tone: "tomato",
    short: "Sweet-sour tomato with a hint of spice.",
    description: "Sweet, sour and a little spicy. Tomato seasoning on slow-roasted makhana for tea-time and tiffin.",
    highlights: ["Roasted, not fried", "No palm oil", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 129), v("150g", "150 g", 150, 249)],
  },
  {
    slug: "roasted-makhana-gur-caramel",
    name: "Gur Caramel Makhana",
    grade: "Sweet · Jaggery",
    category: "roasted",
    tone: "caramel",
    badge: "Sweet",
    featured: true,
    short: "Coated in jaggery caramel. No refined sugar.",
    description:
      "Roasted makhana tumbled in slow-cooked jaggery until it sets into a thin, glassy caramel. Sweetened with gur only.",
    highlights: ["Jaggery, no refined sugar", "Roasted, not fried", "Ready to eat"],
    variants: [v("70g", "70 g", 70, 139), v("150g", "150 g", 150, 269)],
  },

  // ---------- Kitchen & kheer ----------
  {
    slug: "makhana-powder",
    name: "Makhana Powder",
    grade: "Fine ground flour",
    category: "kitchen",
    tone: "sand",
    short: "Stone-ground makhana flour for kheer, rotis, baby food and vrat recipes.",
    description:
      "Roasted makhana ground to a fine, light flour. Stir it into milk for an instant kheer base, thicken gravies, or mix into atta. Popular for fasting days.",
    highlights: ["100% makhana", "Gluten-free by nature", "Vrat friendly"],
    variants: [v("200g", "200 g", 200, 229), v("500g", "500 g", 500, 499)],
  },
  {
    slug: "kheer-cut-makhana",
    name: "Kheer Cut Makhana",
    grade: "Small & broken puffs",
    category: "kitchen",
    tone: "sage",
    short: "Small and broken puffs that cook fast. Made for kheer and curries.",
    description:
      "The small and broken puffs separated during grading. They soften quickly in milk and gravy, so they are the cook's choice for kheer, phirni, matar makhana and raita, at a much lower price than whole grades.",
    highlights: ["Cooks quickly", "Best value for cooking", "Nothing added"],
    variants: [v("250g", "250 g", 250, 249), v("500g", "500 g", 500, 459)],
  },
  {
    slug: "makhana-kheer-mix",
    name: "Makhana Kheer Mix",
    grade: "Just add milk",
    category: "kitchen",
    tone: "lotus",
    short: "Roasted makhana, sugar, cardamom and dry fruits. Kheer in 15 minutes.",
    description:
      "Roasted makhana with sugar, green cardamom, cashew, almond and raisin, measured and ready. Simmer one pack in a litre of milk for about 15 minutes.",
    highlights: ["Serves 5-6", "Ready in 15 minutes", "No preservatives"],
    variants: [v("200g", "200 g", 200, 199)],
  },

  // ---------- Gifting ----------
  {
    slug: "mithila-festive-gift-box",
    name: "Mithila Festive Gift Box",
    grade: "5 packs · Gift-ready",
    category: "gifting",
    tone: "pond",
    badge: "Gift",
    featured: true,
    short: "Jumbo raw makhana with four roasted flavours in a Madhubani-print box.",
    description:
      "One 250 g pack of Jumbo Handpicked Makhana and four 70 g roasted flavours (Desi Ghee, Pink Salt & Pepper, Peri Peri, Gur Caramel) in a rigid box with Madhubani-style artwork. Add a gift note at checkout.",
    highlights: ["5 packs, about 530 g", "Rigid printed box", "Gift note on request"],
    variants: [v("box", "1 box", 900, 899)],
  },
  {
    slug: "roasted-tasting-trio",
    name: "Roasted Tasting Trio",
    grade: "3 × 70 g",
    category: "gifting",
    tone: "amber",
    short: "Three roasted flavours to try before you pick a favourite.",
    description:
      "Three 70 g packs: Desi Ghee Roasted, Peri Peri and Cream & Onion. A simple way to try our roasted range.",
    highlights: ["3 flavours", "Good first order", "Ready to eat"],
    variants: [v("trio", "3 × 70 g", 260, 349)],
  },

  // ---------- Bulk ----------
  {
    slug: "bulk-makhana-4-suta",
    name: "Bulk Classic Makhana",
    grade: "4 Suta · Sack",
    category: "bulk",
    tone: "leaf",
    badge: "Bulk",
    short: "Medium grade in 5 kg and 10 kg food-grade sacks. Shipping included.",
    description:
      "Classic 4 Suta makhana packed in sealed food-grade liner bags inside a carton. For sweet shops, caterers, restaurants and joint families. Price includes shipping anywhere in India.",
    highlights: ["Shipping included", "Sealed liner + carton", "GST invoice on request"],
    variants: [v("5kg", "5 kg", 5000, 5499), v("10kg", "10 kg", 10000, 10499)],
  },
  {
    slug: "bulk-makhana-5-suta",
    name: "Bulk Premium Makhana",
    grade: "5 Suta · Sack",
    category: "bulk",
    tone: "pond",
    badge: "Bulk",
    short: "Large grade in 5 kg and 10 kg food-grade sacks. Shipping included.",
    description:
      "Premium 5 Suta makhana packed in sealed food-grade liner bags inside a carton. For retailers, snack brands and caterers who need a consistent large grade. Price includes shipping anywhere in India.",
    highlights: ["Shipping included", "Sealed liner + carton", "GST invoice on request"],
    variants: [v("5kg", "5 kg", 5000, 6499), v("10kg", "10 kg", 10000, 12499)],
  },
].map((p, i) => ({ inStock: true, featured: false, badge: "", ...p, sort: i }));

// Colours used by the pack illustration for each product.
export const tones = {
  pond: { bg: "#0F3B2E", fg: "#F6E7B8", accent: "#E3A72F" },
  leaf: { bg: "#2F7D5B", fg: "#FFF8E1", accent: "#F2C14E" },
  gold: { bg: "#D99A1E", fg: "#2A1D05", accent: "#0F3B2E" },
  clay: { bg: "#B8532A", fg: "#FFF3E2", accent: "#F2C14E" },
  lotus: { bg: "#C94C73", fg: "#FFF1F5", accent: "#F6D36B" },
  chilli: { bg: "#B3261E", fg: "#FFF0E6", accent: "#F6B93B" },
  sage: { bg: "#7C9A6D", fg: "#FBFBEF", accent: "#0F3B2E" },
  mint: { bg: "#1F8A70", fg: "#F0FFF8", accent: "#F2C14E" },
  amber: { bg: "#E08A1E", fg: "#2B1A03", accent: "#0F3B2E" },
  tomato: { bg: "#D8472B", fg: "#FFF4EC", accent: "#F6D36B" },
  caramel: { bg: "#8A4B1F", fg: "#FFEFD6", accent: "#F2C14E" },
  sand: { bg: "#CDB58A", fg: "#2A2110", accent: "#0F3B2E" },
};
