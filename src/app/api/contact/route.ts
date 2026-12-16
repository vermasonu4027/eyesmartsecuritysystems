import { z } from "zod";
import { sendEmail } from "@/lib/mailer";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { isValidIndianMobile, normalizeIndianMobile } from "@/lib/validation";
import { escapeHtml } from "@/lib/utils";
import { services } from "@/data/services";
import { CONTACT_EMAIL } from "@/lib/constants";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z
    .string()
    .trim()
    .refine(isValidIndianMobile, "Invalid Indian mobile number")
    .transform(normalizeIndianMobile),
  email: z.email("Valid email required").max(254),
  service: z.string().trim().min(1, "Please select a service").max(100),
  message: z.string().trim().max(2000).optional(),
  recaptchaToken: z
    .string({ error: "Spam check missing. Please refresh the page and try again." })
    .min(1, "Spam check missing. Please refresh the page and try again.")
    .max(4096),
  honeypot: z.string().optional(),
});

function json(body: unknown, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

/** Strip CR/LF so user input can't break out of an email header line. */
function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = rateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!limit.allowed) {
    return json(
      { error: "Too many requests. Please try again later or call us directly." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body" }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: first?.message ?? "Invalid form data" }, 400);
  }
  const data = parsed.data;

  if (data.honeypot) {
    return json({ error: "Invalid submission" }, 400);
  }

  const captcha = await verifyRecaptcha(data.recaptchaToken, ip === "unknown" ? undefined : ip);
  if (!captcha.success) {
    console.warn("Contact form reCAPTCHA rejected:", captcha.reason, captcha.score ?? "");
    return json({ error: "Spam check failed. Please refresh the page and try again." }, 400);
  }

  const serviceName = services.find((s) => s.slug === data.service)?.name ?? data.service;

  const safe = {
    name: escapeHtml(data.name),
    phone: escapeHtml(data.phone),
    email: escapeHtml(data.email),
    service: escapeHtml(serviceName),
    message: data.message ? escapeHtml(data.message).replace(/\n/g, "<br/>") : "",
  };

  const htmlEmail = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">New Quote Request from ${safe.name}</h2>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Phone:</strong> +91${safe.phone}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Service:</strong> ${safe.service}</p>
        ${safe.message ? `<p><strong>Message:</strong><br/>${safe.message}</p>` : ""}
        <hr/>
        <p style="font-size: 12px; color: #64748b;">This is an automated email. Reply to ${safe.email} to contact the customer.</p>
      </div>
    `;

  const textEmail = `
New Quote Request from ${data.name}

Name: ${data.name}
Phone: +91${data.phone}
Email: ${data.email}
Service: ${serviceName}
${data.message ? `Message: ${data.message}` : ""}

This is an automated email. Reply to ${data.email} to contact the customer.
    `;

  const result = await sendEmail(
    process.env.MAIL_TO || CONTACT_EMAIL,
    `New Quote Request: ${oneLine(data.name)}`,
    htmlEmail,
    textEmail,
    data.email
  );

  if (!result.success) {
    return json({ error: "Failed to send email. Please try again or call us directly." }, 500);
  }

  return json({ success: true, message: "Quote request sent successfully" }, 200);
}
