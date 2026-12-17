import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { business } from "@/data/business";
import { surveyHref } from "@/data/navigation";

/** Sticky one-tap actions on phones. Hidden on md+ (FloatingActions covers desktop). */
export function MobileActionBar() {
  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Hi, I'm interested in CCTV/security for my shop/office. Please contact me."
  )}`;

  const item =
    "press flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-semibold";

  return (
    <nav
      aria-label="Quick actions"
      className="mobile-action-bar enter-up fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(15_23_42/0.08)] backdrop-blur-md transition-[translate] md:hidden"
    >
      <TrackedLink
        href={`tel:${business.phone}`}
        event="click_call"
        params={{ location: "mobile_bar" }}
        className={`${item} text-foreground hover:text-primary`}
      >
        <Phone className="h-5 w-5 text-primary" aria-hidden />
        Call
      </TrackedLink>
      <TrackedLink
        href={whatsappLink}
        event="click_whatsapp"
        params={{ location: "mobile_bar" }}
        className={`${item} text-foreground hover:text-[#178a45]`}
      >
        <MessageCircle className="h-5 w-5 text-[#1fa855]" aria-hidden />
        WhatsApp
      </TrackedLink>
      <TrackedLink
        href={surveyHref()}
        event="click_survey"
        params={{ location: "mobile_bar" }}
        className={`${item} m-1.5 rounded-lg bg-primary text-white hover:bg-primary-hover hover:text-white`}
      >
        <CalendarCheck className="h-5 w-5" aria-hidden />
        Free Survey
      </TrackedLink>
    </nav>
  );
}
