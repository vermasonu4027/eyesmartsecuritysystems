"use client";

import { useState } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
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
  email: z.string().email("Valid email required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
  honeypot: z.string().optional(),
});

type QuoteFormInputs = z.infer<typeof quoteFormSchema>;

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<QuoteFormInputs>({
    resolver: zodResolver(quoteFormSchema),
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
          email: data.email,
          service: data.service,
          message: data.message || "",
          recaptchaToken,
          honeypot: data.honeypot || "",
        }),
      });

      const result = await res.json();
      if (res.ok) {
        toast.success("Quote request sent! We'll contact you within 24 hours.");
        reset();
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
        strategy="afterInteractive"
      />
      <div>
        <label className="block text-sm font-medium mb-2">Full Name *</label>
        <input
          {...register("name")}
          type="text"
          placeholder="Your name"
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
        {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Phone Number *</label>
          <div className="flex gap-0">
            <div className="flex items-center rounded-l-lg border border-border border-r-0 bg-background px-4 py-2 font-medium text-foreground">
              +91
            </div>
            <input
              {...register("phone")}
              type="tel"
              placeholder="10-digit mobile number"
              maxLength={10}
              className="flex-1 px-4 py-2 rounded-r-lg border border-border border-l-0 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
          </div>
          {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email *</label>
          <input
            {...register("email")}
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
          />
          {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Service Required *</label>
        <select
          {...register("service")}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        >
          <option value="">Select a service</option>
          {services.map((svc) => (
            <option key={svc.slug} value={svc.slug}>
              {svc.name}
            </option>
          ))}
        </select>
        {errors.service && <p className="text-destructive text-sm mt-1">{errors.service.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Message</label>
        <textarea
          {...register("message")}
          placeholder="Any additional details or questions..."
          rows={4}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
        />
      </div>

      <input
        {...register("honeypot")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : "Get Free Quote"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        We&apos;ll respond within 24 hours. No spam, ever.
      </p>

      {/* Required attribution because the reCAPTCHA badge is hidden (see globals.css). */}
      <p className="text-[11px] leading-snug text-muted-foreground text-center">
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
