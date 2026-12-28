"use server";

import { Resend } from "resend";
import { CONTROLLER } from "@/lib/legal";
import { isEmail, validateString } from "@/lib/utils";

export type SendEmailResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "busy" | "failed" };

// Best-effort brake against someone burning the Resend quota. Deliberately
// global per server instance and not per IP, so no personal data is processed
// for it. The privacy notice would have to change otherwise.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
let recentSends: number[] = [];

function takeSlot(): boolean {
  const now = Date.now();
  recentSends = recentSends.filter((t) => now - t < WINDOW_MS);
  if (recentSends.length >= MAX_PER_WINDOW) return false;
  recentSends.push(now);
  return true;
}

export async function sendEmail(formData: FormData): Promise<SendEmailResult> {
  // Honeypot: people never see the field, so only bots fill it in. Report
  // success so they have nothing to adapt to.
  if (formData.get("leave_blank")) return { ok: true };

  const senderEmail = formData.get("email");
  const message = formData.get("message");

  // Consent is the legal basis (Art. 6(1)(a) GDPR), so enforce it server-side
  // too: the client-side `required` attribute is trivially bypassed.
  if (
    formData.get("consent") !== "on" ||
    !isEmail(senderEmail) ||
    !validateString(message, 5000)
  ) {
    return { ok: false, reason: "invalid" };
  }
  if (!takeSlot()) return { ok: false, reason: "busy" };

  try {
    // Created here, not at module scope: the constructor throws without a key.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Contact form <onboarding@resend.dev>",
      to: CONTROLLER.email,
      subject: "Message from portfolio contact form",
      replyTo: senderEmail,
      // Plain text on purpose: visitor input can never turn into markup.
      text: [
        message.trim(),
        "---",
        `Odesílatel: ${senderEmail}`,
        `Souhlas se zpracováním osobních údajů udělen: ${new Date().toISOString()}`,
      ].join("\n\n"),
    });
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    // Details stay in the server log, the visitor only learns that it failed.
    console.error("Contact form: sending failed", error);
    return { ok: false, reason: "failed" };
  }
}
