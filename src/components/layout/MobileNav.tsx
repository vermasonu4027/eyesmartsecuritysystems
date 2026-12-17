"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/data/business";
import { mainNav, surveyHref } from "@/data/navigation";

/**
 * CSS-only mobile menu built on the native Popover API: no animation library.
 * The popover handles Esc, light-dismiss and focus return; this component only
 * closes it after a client-side navigation.
 */
export function MobileNav() {
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const menu = menuRef.current;
    if (menu?.matches(":popover-open")) menu.hidePopover();
  }, [pathname]);

  const close = () => {
    const menu = menuRef.current;
    if (menu?.matches(":popover-open")) menu.hidePopover();
  };

  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Hi, I'd like a free site survey for my shop/office."
  )}`;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="mobile-menu"
        aria-controls="mobile-menu"
        aria-label="Menu"
        className="burger relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1 rounded-lg text-foreground hover:bg-surface"
      >
        <span />
        <span />
        <span />
      </button>

      <div
        id="mobile-menu"
        ref={menuRef}
        popover="auto"
        className="mobile-menu bg-background/97 backdrop-blur-sm"
        aria-label="Site menu"
      >
        <div className="container flex h-full flex-col pt-20 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <nav aria-label="Mobile" className="flex flex-col">
            {mainNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="border-b border-border py-4 text-2xl font-semibold text-foreground hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/products"
              onClick={close}
              className="border-b border-border py-4 text-2xl font-semibold text-foreground hover:text-primary"
            >
              Products
            </Link>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <TrackedLink
              href={surveyHref()}
              event="click_survey"
              params={{ location: "mobile_nav" }}
              onClick={close}
              className={buttonVariants({ size: "lg", className: "w-full" })}
            >
              Book Free Site Survey
            </TrackedLink>
            <div className="grid grid-cols-2 gap-3">
              <TrackedLink
                href={`tel:${business.phone}`}
                event="click_call"
                params={{ location: "mobile_nav" }}
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                <Phone className="h-4 w-4" aria-hidden /> Call
              </TrackedLink>
              <TrackedLink
                href={whatsappLink}
                event="click_whatsapp"
                params={{ location: "mobile_nav" }}
                className={buttonVariants({ variant: "whatsapp", className: "w-full" })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </TrackedLink>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {business.hours.weekdays} · {business.hours.emergency}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
