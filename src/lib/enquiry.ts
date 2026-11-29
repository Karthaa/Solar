import { customerTypes, keralaDistricts } from "@/content/company";
import { interestOptions } from "@/content/technologies";

export type EnquiryInput = {
  name: string;
  phone: string;
  district: string;
  customerType: string;
  interest: string;
  consumption: string | null;
  message: string | null;
  sourcePage: string | null;
  channel: "whatsapp" | "callback";
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";

export function normalisePhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^0(?=\d{10}$)/, "").replace(/^91(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function validateEnquiry(body: Record<string, unknown>): { ok: true; value: EnquiryInput } | { ok: false; fields: Record<string, string> } {
  const fields: Record<string, string> = {};
  const name = clean(body.name, 80);
  const phone = normalisePhone(clean(body.phone, 20));
  const district = clean(body.district, 40);
  const customerType = clean(body.customerType, 40);
  const interest = clean(body.interest, 80);
  if (name.length < 2) fields.name = "Please enter your name.";
  if (!phone) fields.phone = "Please enter a 10-digit Indian mobile number.";
  if (!(keralaDistricts as readonly string[]).includes(district)) fields.district = "Please choose your district.";
  if (!(customerTypes as readonly string[]).includes(customerType)) fields.customerType = "Please choose one.";
  if (!interestOptions.includes(interest)) fields.interest = "Please choose what you are interested in.";
  if (Object.keys(fields).length) return { ok: false, fields };
  return {
    ok: true,
    value: {
      name,
      phone: phone!,
      district,
      customerType,
      interest,
      consumption: clean(body.consumption, 120) || null,
      message: clean(body.message, 2000) || null,
      sourcePage: clean(body.sourcePage, 200) || null,
      channel: body.channel === "callback" ? "callback" : "whatsapp",
    },
  };
}

// Cloudflare's published always-pass test secret. Accepting it locally avoids a network call in dev;
// it would pass Cloudflare's own check anyway, so production must use a real secret.
const TEST_SECRET_PASS = "1x0000000000000000000000000000000AA";

export async function verifyTurnstile(token: string, secret: string | undefined, ip: string | null) {
  // No real Turnstile keys yet: the form uses Cloudflare's always-pass test site key,
  // so accept any token. Once NEXT_PUBLIC_TURNSTILE_SITE_KEY is set, a secret is required.
  if (!secret) return !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && token.length > 0;
  if (secret === TEST_SECRET_PASS) return token.length > 0;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function hashIp(ip: string, salt: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
