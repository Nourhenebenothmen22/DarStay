"use server";

import { headers } from "next/headers";
import { getStayBySlug } from "@/content/stays";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initial: EnquiryState = { status: "idle", message: "" };
export async function enquiryInitialState(): Promise<EnquiryState> { return initial; }

// Best-effort in-memory rate limit (resets on server restart/cold start; not shared across instances).
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 3;
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clean(value: FormDataEntryValue | null, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const honeypot = clean(formData.get("company"), 100);
  if (honeypot) return { status: "success", message: "Your request was sent to the host. They will reply by email." };

  const slug = clean(formData.get("slug"), 80);
  const stay = getStayBySlug(slug);
  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200);
  const from = clean(formData.get("from"), 20);
  const to = clean(formData.get("to"), 20);
  const guests = clean(formData.get("guests"), 10);
  const message = clean(formData.get("message"), 2000);

  if (!stay) return { status: "error", message: "This stay could not be found. Please refresh and try again." };
  if (name.length < 2) return { status: "error", message: "Please enter your name." };
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email address." };
  if (message.length < 10) return { status: "error", message: "Please add a short message (at least 10 characters)." };

  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many requests. Please wait a few minutes and try again." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.DARSTAY_ENQUIRY_TO;
  const fromEmail = process.env.DARSTAY_ENQUIRY_FROM || "DarStay <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return {
      status: "error",
      message: "Sending is not configured yet. This showcase cannot deliver your request right now.",
    };
  }

  const subject = `Stay enquiry: ${stay.name}`;
  const text = [
    `Stay: ${stay.name} (${stay.region}, ${stay.country})`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Check-in: ${from || "Not specified"}`,
    `Check-out: ${to || "Not specified"}`,
    `Guests: ${guests || "Not specified"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromEmail, to: [toEmail], reply_to: email, subject, text }),
    });
    if (!res.ok) {
      return { status: "error", message: "Your request could not be sent right now. Please try again later." };
    }
    return { status: "success", message: "Your request was sent to the host. They will reply by email." };
  } catch {
    return { status: "error", message: "Your request could not be sent right now. Please try again later." };
  }
}
