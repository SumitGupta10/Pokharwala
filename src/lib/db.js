import mongoose from "mongoose";
import dns from "node:dns";

const RETRY_AFTER_FAILURE_MS = 20_000;

// Reuse one connection across hot reloads and route handlers.
const cache = globalThis.__makhanaDb || (globalThis.__makhanaDb = { conn: null, promise: null, failedAt: 0 });

function fixLoopbackDns(uri) {
  // Some Windows machines expose only 127.0.0.1 as the DNS server to Node,
  // which breaks the SRV lookup that mongodb+srv:// (Atlas) needs.
  if (!uri.startsWith("mongodb+srv://")) return;
  const servers = dns.getServers();
  const allLoopback = servers.length > 0 && servers.every((s) => s.startsWith("127.") || s === "::1");
  if (allLoopback) dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (cache.conn && mongoose.connection.readyState === 1) return cache.conn;
  if (cache.failedAt && Date.now() - cache.failedAt < RETRY_AFTER_FAILURE_MS) {
    throw new Error("Database unavailable (retrying shortly)");
  }

  if (!cache.promise) {
    fixLoopbackDns(uri);
    cache.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 4000, bufferCommands: false })
      .then((m) => {
        cache.failedAt = 0;
        return m;
      })
      .catch((err) => {
        cache.promise = null;
        cache.failedAt = Date.now();
        throw err;
      });
  }
  cache.conn = await cache.promise;
  return cache.conn;
}
