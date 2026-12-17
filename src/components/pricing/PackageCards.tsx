import { Check } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { buttonVariants } from "@/components/ui/button";
import { packages } from "@/data/packages";
import { surveyHref } from "@/data/navigation";
import { priceFor, formatRange } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { City } from "@/types";

export function PackageCards({ city }: { city?: City }) {
  return (
    <RevealGroup className="grid gap-5 lg:grid-cols-3">
      {packages.map((pkg) => {
        const range = priceFor(pkg, city);
        return (
          <article
            key={pkg.slug}
            className={cn(
              "lift reveal relative flex flex-col rounded-2xl border bg-background p-6 md:p-7",
              pkg.popular ? "border-primary shadow-lg shadow-primary/10" : "border-border"
            )}
          >
            {pkg.popular && (
              <span className="shimmer-once absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                Most popular for offices
              </span>
            )}
            <h3 className="text-xl font-bold">{pkg.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{pkg.tagline}</p>

            <p className="mt-5">
              {range ? (
                <>
                  <span className="block text-2xl font-extrabold text-foreground md:text-3xl">{formatRange(range)}</span>
                  <span className="text-sm text-muted-foreground">
                    + 18% GST{city ? ` · ${city.name}` : " · Delhi NCR"}
                  </span>
                </>
              ) : (
                <>
                  <span className="block text-2xl font-extrabold text-foreground md:text-3xl">Custom quote</span>
                  <span className="text-sm text-muted-foreground">After a free site survey</span>
                </>
              )}
            </p>

            <ul className="my-6 space-y-2.5">
              {pkg.includes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mb-5 text-xs text-muted-foreground">Best for: {pkg.bestFor}</p>

            <TrackedLink
              href={surveyHref({ pkg: pkg.slug, city: city?.slug })}
              event="click_survey"
              params={{ location: city ? "city_page" : "packages", package: pkg.slug, city: city?.slug }}
              className={buttonVariants({
                variant: pkg.popular ? "default" : "outline",
                className: "mt-auto w-full",
              })}
            >
              Book Free Site Survey
            </TrackedLink>
          </article>
        );
      })}
    </RevealGroup>
  );
}
