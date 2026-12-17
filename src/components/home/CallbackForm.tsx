"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { business } from "@/data/business";
import { track } from "@/lib/analytics";
import { isValidIndianMobile, normalizeIndianMobile } from "@/lib/validation";

/**
 * 10-digit callback request. WhatsApp-only by decision: opens WhatsApp with the number
 * pre-filled, and the visitor presses send. Tracked as `whatsapp_callback_intent`.
 */
export function CallbackForm() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      setError("Please enter your mobile number");
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number");
      return;
    }
    const normalized = normalizeIndianMobile(phone);
    const message = `Hi, please call me back at +91${normalized} about CCTV/security for my business.`;
    track("whatsapp_callback_intent", { location: "hero" });
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setPhone("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Request a callback">
      <label htmlFor="callback-phone" className="mb-2 block text-sm font-semibold text-white">
        Get a callback in minutes
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1">
          <span className="flex items-center rounded-l-lg border border-r-0 border-white/20 bg-white px-3 font-semibold text-slate-900">
            +91
          </span>
          <input
            id="callback-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
              setError("");
            }}
            maxLength={10}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "callback-error callback-note" : "callback-note"}
            className="min-w-0 flex-1 rounded-r-lg border border-l-0 border-white/20 bg-white px-3 py-3 text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          />
        </div>
        <Button type="submit" size="lg" className="sm:w-auto">
          Call Me Back
        </Button>
      </div>
      {error && (
        <p id="callback-error" role="alert" className="enter-fade mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
      <p id="callback-note" className="mt-2 text-xs text-slate-400">
        Opens WhatsApp with your number. We use it only to call you back.{" "}
        <Link href="/privacy-policy" className="text-slate-300 underline hover:text-white">
          Privacy
        </Link>
      </p>
    </form>
  );
}
