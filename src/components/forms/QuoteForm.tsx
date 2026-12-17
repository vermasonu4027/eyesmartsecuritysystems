"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { cities } from "@/data/cities";
import { packages } from "@/data/packages";
import { track } from "@/lib/analytics";
import { isValidIndianMobile, normalizeIndianMobile } from "@/lib/validation";
import { RECAPTCHA_ACTION, RECAPTCHA_SITE_KEY } from "@/lib/constants";
import { toast } from "sonner";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

/** Get a fresh reCAPTCHA v3 token (tokens expire after 2 minutes, so fetch at submit time). */
function getRecaptchaToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha) {
      reject(new Error("reCAPTCHA not loaded"));
      return;
    }
    grecaptcha.ready(() => {
      grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: RECAPTCHA_ACTION }).then(resolve, reject);
    });
  });
}

const quoteFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().refine((val) => isValidIndianMobile(val), "Invalid Indian mobile number"),
  email: z.union([z.string().email("Please enter a valid email or leave it blank"), z.literal("")]).optional(),
  service: z.string().min(1, "Please select a service"),
  city: z.string().min(1, "Please select your city"),
  pkg: z.string().optional(),
  message: z.string().optional(),
  honeypot: z.string().optional(),
});

type QuoteFormInputs = z.infer<typeof quoteFormSchema>;

const INTENTS = ["survey", "quote", "amc"] as const;
type Intent = (typeof INTENTS)[number];

const inputClass =
  "w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";

/** Reads ?intent=&pkg=&city= so "Book Free Site Survey" links arrive pre-filled. */
export function QuoteForm() {
  const searchParams = useSearchParams();
  const rawIntent = searchParams.get("intent");
  const intent: Intent = INTENTS.includes(rawIntent as Intent) ? (rawIntent as Intent) : "quote";
  const pkgParam = searchParams.get("pkg") ?? "";
  const cityParam = searchParams.get("city") ?? "";
  const defaultPkg = packages.some((p) => p.slug === pkgParam) ? pkgParam : "";
  const defaultCity = cities.some((c) => c.slug === cityParam) ? cityParam : "";
  const defaultService =
    intent === "amc" ? "amc-repair" : defaultPkg === "office-8cam-biometric" ? "biometric-access" : defaultPkg ? "cctv-surveillance" : "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<QuoteFormInputs>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: { city: defaultCity, pkg: defaultPkg, service: defaultService },
  });

  const onSubmit = async (data: QuoteFormInputs) => {
    if (data.honeypot) return;

    setIsSubmitting(true);
    try {
      let recaptchaToken: string;
      try {
        recaptchaToken = await getRecaptchaToken();
      } catch {
        toast.error("Spam check couldn't load. Please disable ad-blockers for this site or call us directly.");
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: normalizeIndianMobile(data.phone),
          email: data.email || "",
          service: data.service,
          city: data.city,
          pkg: data.pkg || undefined,
          intent,
          message: data.message || "",
          recaptchaToken,
          honeypot: data.honeypot || "",
        }),
      });

      const result = await res.json();
      if (res.ok) {
        toast.success(
          intent === "survey"
            ? "Survey request sent! We'll call you to fix a time."
            : "Request sent! We'll contact you within 24 hours."
        );
        track("generate_lead", { location: "contact", city: data.city, package: data.pkg || undefined, intent });
        setSent(true);
        reset({ city: data.city, pkg: "", service: "" });
      } else {
        toast.error(result.error || "Failed to send request. Please try again.");
      }
    } catch {
      toast.error("An error occurred. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
        strategy="afterInteractive"
      />

      {sent && (
        <p role="status" className="enter-fade flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-foreground">
          <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">✓</span>
          Thanks! Your request reached our team. We&apos;ll call you shortly.
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className="mb-2 block text-sm font-medium">Full name *</label>
          <input id="qf-name" {...register("name")} type="text" autoComplete="name" placeholder="Your name" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "qf-name-err" : undefined} className={inputClass} />
          {errors.name && <p id="qf-name-err" className="enter-fade mt-1 text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="qf-phone" className="mb-2 block text-sm font-medium">Mobile number *</label>
          <div className="flex">
            <span className="flex items-center rounded-l-lg border border-r-0 border-border bg-surface px-3 font-medium text-foreground">+91</span>
            <input id="qf-phone" {...register("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" maxLength={10} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "qf-phone-err qf-consent" : "qf-consent"} className={`${inputClass} rounded-l-none`} />
          </div>
          {errors.phone && <p id="qf-phone-err" className="enter-fade mt-1 text-sm text-destructive">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="qf-city" className="mb-2 block text-sm font-medium">City *</label>
          <select id="qf-city" {...register("city")} aria-invalid={errors.city ? true : undefined} className={inputClass}>
            <option value="">Select your city</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
          {errors.city && <p className="enter-fade mt-1 text-sm text-destructive">{errors.city.message}</p>}
        </div>

        <div>
          <label htmlFor="qf-service" className="mb-2 block text-sm font-medium">Service required *</label>
          <select id="qf-service" {...register("service")} aria-invalid={errors.service ? true : undefined} className={inputClass}>
            <option value="">Select a service</option>
            {services.map((svc) => (
              <option key={svc.slug} value={svc.slug}>{svc.name}</option>
            ))}
          </select>
          {errors.service && <p className="enter-fade mt-1 text-sm text-destructive">{errors.service.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="qf-pkg" className="mb-2 block text-sm font-medium">Package (optional)</label>
          <select id="qf-pkg" {...register("pkg")} className={inputClass}>
            <option value="">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="qf-email" className="mb-2 block text-sm font-medium">Email (optional)</label>
          <input id="qf-email" {...register("email")} type="email" autoComplete="email" placeholder="you@business.com" aria-invalid={errors.email ? true : undefined} className={inputClass} />
          {errors.email && <p className="enter-fade mt-1 text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="qf-message" className="mb-2 block text-sm font-medium">Message (optional)</label>
        <textarea id="qf-message" {...register("message")} placeholder="e.g. 2-floor shop, need 6 cameras and mobile view" rows={4} className={inputClass} />
      </div>

      <input
        {...register("honeypot")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : intent === "survey" ? "Book Free Site Survey" : intent === "amc" ? "Request AMC / Repair" : "Get Free Quote"}
      </Button>

      <p id="qf-consent" className="text-xs text-muted-foreground">
        By submitting, you agree that Eye Smart Security Systems may contact you by phone, WhatsApp or email about this
        request. We use your details only for this purpose. See our{" "}
        <Link href="/privacy-policy" className="underline">privacy policy</Link>.
      </p>

      {/* Required attribution because the reCAPTCHA badge is hidden (see globals.css). */}
      <p className="text-[11px] leading-snug text-muted-foreground">
        This site is protected by reCAPTCHA and the Google{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          Terms of Service
        </a>{" "}
        apply.
      </p>
    </form>
  );
}
