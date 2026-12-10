import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "mk_admin";
const SESSION_HOURS = 12;

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "";
}

function sign(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret());
}

export function checkPassword(input) {
  const expected = Buffer.from(process.env.ADMIN_PASSWORD || "", "utf8");
  const given = Buffer.from(String(input || ""), "utf8");
  return expected.length > 0 && expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

export function createSessionToken() {
  const expires = String(Date.now() + SESSION_HOURS * 3600 * 1000);
  return `${expires}.${sign(expires)}`;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  };
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value || "";
  const [expires, mac] = token.split(".");
  if (!expires || !mac) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return false;
  return Number(expires) > Date.now();
}
