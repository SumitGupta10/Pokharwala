import { connectDb } from "./db";
import Product from "@/models/Product";
import { catalog } from "./catalog";

function plain(doc) {
  return {
    slug: doc.slug,
    name: doc.name,
    grade: doc.grade || "",
    category: doc.category,
    tone: doc.tone || "pond",
    badge: doc.badge || "",
    featured: Boolean(doc.featured),
    short: doc.short || "",
    description: doc.description || "",
    highlights: doc.highlights || [],
    image: doc.image || "",
    variants: (doc.variants || []).map((v) => ({ sku: v.sku, label: v.label, grams: v.grams, price: v.price })),
    inStock: doc.inStock !== false,
    sort: doc.sort || 0,
  };
}

// First run: copy the catalogue into MongoDB. Requests that arrive together share
// one seeding run, and the unique slug index is built first, so nothing is duplicated.
const seedState = globalThis.__makhanaSeed || (globalThis.__makhanaSeed = { promise: null });

function seedOnce() {
  if (!seedState.promise) {
    seedState.promise = (async () => {
      await Product.createIndexes();
      await Product.bulkWrite(
        catalog.map((p) => ({
          updateOne: { filter: { slug: p.slug }, update: { $setOnInsert: p }, upsert: true },
        })),
        { ordered: false }
      );
    })().finally(() => {
      seedState.promise = null;
    });
  }
  return seedState.promise;
}

// Reads products from MongoDB, seeding it from the catalogue on first run.
// `strict` (used when taking money) refuses to fall back to the built-in catalogue.
export async function getProducts({ strict = false } = {}) {
  try {
    await connectDb();
    let docs = await Product.find({}).sort({ sort: 1 }).lean();
    if (docs.length === 0) {
      await seedOnce();
      docs = await Product.find({}).sort({ sort: 1 }).lean();
    }
    return docs.map(plain);
  } catch (err) {
    if (strict) throw err;
    console.warn("[products] database unavailable, showing built-in catalogue:", err.message);
    return catalog.map(plain);
  }
}

export async function getProduct(slug) {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}
