"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, setAnalyticsConsent } from "@/lib/analytics";

/** Small analytics consent notice. Only rendered when GA is configured (see layout). */
export function ConsentNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      // ignore
    }
    if (!stored) {
      // Reading storage is only possible on the client after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const choose = (granted: boolean) => {
    setAnalyticsConsent(granted);
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="enter-up fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-xl rounded-xl border border-border bg-background p-4 shadow-xl md:bottom-6 md:left-6 md:right-auto"
    >
      <p className="text-sm text-foreground">
        We use Google Analytics cookies to see which pages help visitors and improve the site. No
        ads, no selling data.{" "}
        <Link href="/privacy-policy" className="underline">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose(true)}
          className="press rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="press rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-surface"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
