import { indianStates } from "./site";

export const clean = (value, max = 200) =>
  String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export function normalizePhone(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  const ten = digits.length > 10 ? digits.slice(-10) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : "";
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || ""));
export const isPincode = (value) => /^[1-9]\d{5}$/.test(String(value || ""));

// Returns { data } or { error } for the checkout form. Used on the server; the
// browser runs the same function so people see problems before ordering.
export function validateCheckout(input) {
  const customer = input?.customer || {};
  const address = input?.address || {};

  const name = clean(customer.name, 80);
  const phone = normalizePhone(customer.phone);
  const email = clean(customer.email, 120).toLowerCase();
  const line1 = clean(address.line1, 200);
  const line2 = clean(address.line2, 200);
  const landmark = clean(address.landmark, 120);
  const city = clean(address.city, 80);
  const state = clean(address.state, 60);
  const pincode = clean(address.pincode, 6);
  const note = clean(input?.note, 300);

  const errors = {};
  if (name.length < 2) errors.name = "Enter your full name";
  if (!phone) errors.phone = "Enter a valid 10-digit mobile number";
  if (email && !isEmail(email)) errors.email = "Enter a valid email or leave it empty";
  if (line1.length < 5) errors.line1 = "Enter house number, street and area";
  if (city.length < 2) errors.city = "Enter your city, town or village";
  if (!indianStates.includes(state)) errors.state = "Choose your state";
  if (!isPincode(pincode)) errors.pincode = "Enter a valid 6-digit PIN code";

  if (Object.keys(errors).length) return { errors };
  return {
    data: {
      customer: { name, phone, email },
      address: { line1, line2, landmark, city, state, pincode },
      note,
    },
  };
}
