import { CalendarCheck, Phone } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/data/business";
import { surveyHref } from "@/data/navigation";

interface CTABannerProps {
  title?: string;
  description?: string;
  city?: string;
}

export function CTABanner({
  title = "Ready to Secure Your Shop, Office, or Café?",
  description = "Book a free site survey. We'll map your blind spots and give you a clear, itemised quote. No obligation.",
  city,
}: CTABannerProps) {
  const location = city ? "city_page" : "cta_banner";
  return (
    <section className="bg-gradient-to-br from-green-700 to-emerald-800 py-16 md:py-20">
      <div className="container text-center text-white">
        <h2 className="reveal text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="reveal mx-auto mt-4 max-w-2xl text-base text-green-50 md:text-lg">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <TrackedLink
            href={surveyHref({ city })}
            event="click_survey"
            params={{ location, city }}
            className={buttonVariants({ variant: "white", size: "lg", className: "sweep w-full sm:w-auto" })}
          >
            <CalendarCheck className="h-5 w-5" aria-hidden />
            Book Free Site Survey
          </TrackedLink>
          <TrackedLink
            href={`tel:${business.phone}`}
            event="click_call"
            params={{ location, city }}
            className={buttonVariants({ variant: "outlineLight", size: "lg", className: "w-full sm:w-auto" })}
          >
            <Phone className="h-5 w-5" aria-hidden />
            Call Now: {business.phoneDisplay}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
