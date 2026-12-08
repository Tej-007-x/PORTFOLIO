import nodemailer from "nodemailer";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, RateLimitEntry>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  if (ip === "unknown") return false;

  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (entry.resetAt <= now) {
      rateLimitMap.delete(key);
    }
  }

  const existing = rateLimitMap.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function buildEmailContent(name: string, email: string, message: string) {
  const timestamp = new Date().toLocaleString("en-GB", {
    timeZone: "Europe/Rome",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const subject = `[Portfolio Contact] New message from ${stripHeaderBreaks(name)}`;

  const text = [
    "New Direct Message from your Portfolio",
    `Received: ${timestamp} (Europe/Rome)`,
    `From: ${name} <${email}>`,
    "",
    "Message:",
    message,
  ].join("\n");

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0b101b; color: #e2e8f0; border: 1px solid #1e293b; border-radius: 12px; overflow: hidden;">
      <div style="padding: 20px 24px; background: linear-gradient(90deg, #0ea5e9, #6366f1); color: #ffffff;">
        <h2 style="margin: 0; font-size: 18px; font-weight: 700;">New Portfolio Direct Message</h2>
        <p style="margin: 4px 0 0; font-size: 12px; opacity: 0.9;">Received ${escapeHtml(timestamp)} (Europe/Rome)</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #94a3b8; width: 90px;">Name:</td>
            <td style="padding: 6px 0; color: #f8fafc; font-weight: 600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #94a3b8;">Email:</td>
            <td style="padding: 6px 0;">
              <a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a>
            </td>
          </tr>
        </table>
        <div style="padding: 16px; background: #111827; border: 1px solid #1f2937; border-radius: 8px; color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #94a3b8;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}).
        </p>
      </div>
    </div>
  `.trim();

  return { subject, text, html };
}

async function sendViaGmail(params: {
  to: string;
  replyToName: string;
  replyToEmail: string;
  subject: string;
  text: string;
  html: string;
}) {
  const gmailUser = process.env.GMAIL_USER?.trim() || params.to;
  const gmailPass = process.env.GMAIL_APP_PASSWORD!.replace(/\s+/g, "");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${gmailUser}>`,
    to: params.to,
    replyTo: `"${stripHeaderBreaks(params.replyToName)}" <${params.replyToEmail}>`,
    subject: params.subject,
    text: params.text,
    html: params.html,
  });
}

async function sendViaResend(params: {
  to: string;
  replyToEmail: string;
  subject: string;
  text: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY!.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      reply_to: params.replyToEmail,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend API error (${response.status}): ${details}`);
  }
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without sending an email
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return Response.json(
      { error: "Too many messages sent recently. Please try again shortly." },
      { status: 429 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || name.length > 120) {
    return Response.json(
      { error: "Please provide a valid name (1–120 characters)." },
      { status: 400 }
    );
  }

  if (
    !email ||
    email.length > 254 ||
    /[\r\n]/.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return Response.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length > 5000) {
    return Response.json(
      { error: "Please provide a message (1–5000 characters)." },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PERSONAL_INFO.email;
  const hasGmail = Boolean(process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, ""));
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());

  if (!hasGmail && !hasResend) {
    console.warn(
      "[contact] Email notification skipped: set GMAIL_APP_PASSWORD or RESEND_API_KEY in .env.local."
    );
    return Response.json(
      {
        error: `Email delivery is not configured yet on the server. Please email ${toEmail} directly.`,
      },
      { status: 503 }
    );
  }

  const { subject, text, html } = buildEmailContent(name, email, message);

  try {
    if (hasGmail) {
      await sendViaGmail({
        to: toEmail,
        replyToName: name,
        replyToEmail: email,
        subject,
        text,
        html,
      });
    } else {
      await sendViaResend({
        to: toEmail,
        replyToEmail: email,
        subject,
        text,
        html,
      });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to deliver notification email:", error);
    return Response.json(
      {
        error: `Failed to deliver your message right now. Please try again or email ${toEmail} directly.`,
      },
      { status: 502 }
    );
  }
}
