"use client";

import { usePathname } from "next/navigation";
import { Phone, MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { business } from "@/data/business";

/** Desktop/tablet floating Call + WhatsApp. Phones use MobileActionBar instead. */
export function FloatingActions() {
  const pathname = usePathname();
  if (pathname?.startsWith("/contact")) return null;

  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Hi, I'm interested in your security systems. Please contact me."
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
      <TrackedLink
        href={whatsappLink}
        event="click_whatsapp"
        params={{ location: "floating" }}
        className="press flex h-14 w-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-lg hover:bg-[#178a45] hover:text-white"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" aria-hidden />
      </TrackedLink>
      <TrackedLink
        href={`tel:${business.phone}`}
        event="click_call"
        params={{ location: "floating" }}
        className="press flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-hover hover:text-white"
        aria-label={`Call ${business.phoneDisplay}`}
      >
        <Phone className="h-6 w-6" aria-hidden />
      </TrackedLink>
    </div>
  );
}
