export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://eyesmartsecuritysystems.com";
export const PHONE = process.env.NEXT_PUBLIC_PHONE || "+916307972402";
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "916307972402";
// reCAPTCHA v3 site key is public by design (it ships in the page HTML and is
// locked to allowed domains in the reCAPTCHA admin). The SECRET key must never
// be hardcoded: it is read from RECAPTCHA_SECRET_KEY on the server only.
export const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfxQEkuAAAAAFcXrNCOZeElnD6tEmX1mc_h0GGu";
export const RECAPTCHA_ACTION = "contact";
export const RECAPTCHA_MIN_SCORE = 0.5;

export const CONTACT_EMAIL = "info@eyesmartsecuritysystems.com";
export const CONTACT_PHONE = "+916307972402";
