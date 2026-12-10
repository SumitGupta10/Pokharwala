// Copies the catalogue in src/lib/catalog.js into MongoDB.
// Run after you change names, prices or pack sizes:  npm run seed
import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { catalog } from "../src/lib/catalog.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  const file = path.join(root, ".env.local");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

loadEnv();
if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is not set in .env.local");
  process.exit(1);
}

// Some Windows machines show Node only 127.0.0.1 as the DNS server, which breaks
// the lookup Atlas (mongodb+srv://) needs. Use public DNS in that case.
if (process.env.MONGODB_URI.startsWith("mongodb+srv://")) {
  const servers = dns.getServers();
  if (servers.length > 0 && servers.every((s) => s.startsWith("127.") || s === "::1")) dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 6000 });
const products = mongoose.connection.collection("products");

for (const product of catalog) {
  const { inStock, ...rest } = product;
  await products.updateOne(
    { slug: product.slug },
    {
      $set: { ...rest, updatedAt: new Date() },
      // Stock is managed in the database, so a re-seed does not switch items back on.
      $setOnInsert: { inStock, image: "", createdAt: new Date() },
    },
    { upsert: true }
  );
}

const slugs = catalog.map((p) => p.slug);
const removed = await products.deleteMany({ slug: { $nin: slugs } });
console.log(`Seeded ${catalog.length} products. Removed ${removed.deletedCount} that are no longer in the catalogue.`);
await mongoose.disconnect();
