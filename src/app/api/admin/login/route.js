import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, checkPassword, createSessionToken, sessionCookieOptions } from "@/lib/adminAuth";

export const runtime = "nodejs";

// Slows down password guessing: 8 tries per address every 15 minutes.
const attempts = globalThis.__mkLoginAttempts || (globalThis.__mkLoginAttempts = new Map());
const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 8;

export async function POST(request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { ok: false, message: "Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in .env.local first." },
      { status: 503 }
    );
  }

  const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const now = Date.now();
  const entry = attempts.get(ip);
  const record = entry && now - entry.start < WINDOW_MS ? entry : { start: now, count: 0 };
  if (record.count >= MAX_TRIES) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}

  if (!checkPassword(body?.password)) {
    record.count += 1;
    attempts.set(ip, record);
    return NextResponse.json({ ok: false, message: "Wrong password" }, { status: 401 });
  }

  attempts.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions());
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, "", { ...sessionCookieOptions(), maxAge: 0 });
  return response;
}
