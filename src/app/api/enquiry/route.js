import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { clean, isEmail, normalizePhone } from "@/lib/validate";
import Enquiry from "@/models/Enquiry";

export const runtime = "nodejs";

const MIN_QUOTE_KG = 25;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request" }, { status: 400 });
  }

  // Hidden field real people never fill in.
  if (body?.website) return NextResponse.json({ ok: true });

  const wholesale = body?.type === "wholesale";
  const name = clean(body?.name, 80);
  const phone = normalizePhone(body?.phone);
  const email = clean(body?.email, 120).toLowerCase();
  const errors = {};
  if (name.length < 2) errors.name = "Enter your name";
  if (!phone) errors.phone = "Enter a valid 10-digit mobile number";
  if (email && !isEmail(email)) errors.email = "Enter a valid email or leave it empty";

  // Extra fields sent by the wholesale quote form (the short enquiry form does not send them).
  const quote = wholesale && body?.grade !== undefined;
  const pincode = clean(body?.pincode, 6);
  const quantityKg = Number(body?.quantityKg);
  const neededBy = clean(body?.neededBy, 10);
  if (quote) {
    if (clean(body?.city, 80).length < 2) errors.city = "Enter your city";
    if (pincode && !/^[1-9]\d{5}$/.test(pincode)) errors.pincode = "Enter a 6-digit PIN code or leave it empty";
    if (!clean(body?.grade, 40)) errors.grade = "Choose a grade";
    if (!Number.isFinite(quantityKg) || quantityKg < MIN_QUOTE_KG || quantityKg > 100000) {
      errors.quantityKg = `Enter a quantity of ${MIN_QUOTE_KG} kg or more`;
    }
    if (neededBy && !/^\d{4}-\d{2}-\d{2}$/.test(neededBy)) errors.neededBy = "Choose a valid date";
  }

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please check your details", errors }, { status: 422 });
  }

  try {
    await connectDb();
    await Enquiry.create({
      type: wholesale ? "wholesale" : "contact",
      name,
      phone,
      email,
      business: clean(body?.business, 120),
      city: clean(body?.city, 80),
      quantity: quote ? `${Math.round(quantityKg)} kg` : clean(body?.quantity, 60),
      message: clean(body?.message, 1000),
      ...(quote && {
        street: clean(body?.street, 160),
        state: clean(body?.state, 60),
        pincode,
        grade: clean(body?.grade, 40),
        neededBy,
      }),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not save your enquiry. Please call or WhatsApp us instead." },
      { status: 503 }
    );
  }
}
