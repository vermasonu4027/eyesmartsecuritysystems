import "server-only";
import nodemailer from "nodemailer";

const port = parseInt(process.env.SMTP_PORT || "465", 10);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  text?: string,
  replyTo?: string
) {
  try {
    const result = await transporter.sendMail({
      from: process.env.MAIL_FROM || "info@eyesmartsecuritysystems.com",
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ""),
      ...(replyTo ? { replyTo } : {}),
    });
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false, error: String(error) };
  }
}
