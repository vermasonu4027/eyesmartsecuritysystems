import Link from "next/link";
import { CalendarClock, Star, Trophy, Wrench } from "lucide-react";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { business, googleReviewsUrl, yearsInBusiness } from "@/data/business";

export const brands = ["Hikvision", "CP Plus", "Dahua", "eSSL", "Honeywell"];

/** Verified proof strip + "Brands we install" (text wordmarks; no "authorized" claim). */
export function TrustStrip() {
  const stats = [
    {
      icon: Star,
      value: `${business.rating.value.toFixed(1)}★`,
      label: `Google rating · ${business.rating.count}+ reviews`,
      href: googleReviewsUrl,
    },
    { icon: Wrench, value: "3,000+", label: "Installations since 2013" },
    { icon: Trophy, value: `${yearsInBusiness}+ yrs`, label: "Securing Delhi NCR" },
    { icon: CalendarClock, value: "Same / next day", label: "Free site survey" },
  ];

  return (
    <section aria-label="Why customers trust us" className="border-b border-border bg-surface">
      <div className="container py-8">
        <RevealGroup as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, href }) => {
            const body = (
              <>
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-lg font-bold leading-tight text-foreground md:text-xl">{value}</span>
                  <span className="block text-xs text-muted-foreground md:text-sm">{label}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <Link href={href} className="flex items-start gap-3 rounded-lg p-2 hover:bg-background">
                    {body}
                  </Link>
                ) : (
                  <div className="flex items-start gap-3 p-2">{body}</div>
                )}
              </li>
            );
          })}
        </RevealGroup>

        <div className="mt-6 flex flex-col items-center gap-3 border-t border-border pt-6 md:flex-row md:justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brands we install</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {brands.map((brand) => (
              <li key={brand} className="font-heading text-lg font-bold tracking-tight text-slate-400 md:text-xl">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
