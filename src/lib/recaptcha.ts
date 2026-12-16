import "server-only";
import { RECAPTCHA_ACTION, RECAPTCHA_MIN_SCORE } from "@/lib/constants";

type RecaptchaResult =
  | { success: true; score: number }
  | { success: false; reason: string; score?: number };

interface SiteVerifyResponse {
  success: boolean;
  score?: number;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

/**
 * Verify a reCAPTCHA v3 token server-side.
 * Always required: a missing secret key fails closed.
 */
export async function verifyRecaptcha(token: string, remoteIp?: string): Promise<RecaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("reCAPTCHA: RECAPTCHA_SECRET_KEY is not configured");
    return { success: false, reason: "not-configured" };
  }

  try {
    const params = new URLSearchParams({ secret, response: token });
    if (remoteIp) params.set("remoteip", remoteIp);

    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      cache: "no-store",
    });

    const data = (await response.json()) as SiteVerifyResponse;

    if (!data.success) {
      return { success: false, reason: (data["error-codes"] ?? ["invalid-token"]).join(",") };
    }
    if (data.action !== RECAPTCHA_ACTION) {
      return { success: false, reason: "action-mismatch", score: data.score };
    }
    const score = data.score ?? 0;
    if (score < RECAPTCHA_MIN_SCORE) {
      return { success: false, reason: "low-score", score };
    }
    return { success: true, score };
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return { success: false, reason: "network-error" };
  }
}
