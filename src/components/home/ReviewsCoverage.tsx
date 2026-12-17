import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { business, googleReviewsUrl } from "@/data/business";
import { cities } from "@/data/cities";
import { verifiedTestimonials } from "@/data/testimonials";
import type { Testimonial } from "@/types";

export function ReviewCards({ items }: { items: Testimonial[] }) {
  return (
    <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.slice(0, 6).map((t) => (
        <figure key={`${t.name}-${t.date ?? ""}`} className="reveal rounded-xl border border-border bg-background p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="flex" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </span>
            {t.propertyType && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {t.propertyType}
              </span>
            )}
          </div>
          <blockquote className="text-sm text-foreground">&ldquo;{t.text}&rdquo;</blockquote>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            {t.name}
            {t.location && ` · ${t.location}`}
          </figcaption>
        </figure>
      ))}
    </RevealGroup>
  );
}

export function RatingBadge() {
  return (
    <Link
      href={googleReviewsUrl}
      className="press inline-flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 text-foreground hover:border-primary hover:text-foreground"
    >
      <span className="text-3xl font-extrabold">{business.rating.value.toFixed(1)}</span>
      <span>
        <span className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
          ))}
        </span>
        <span className="text-sm text-muted-foreground">
          {business.rating.count}+ Google reviews · Read or leave a review →
        </span>
      </span>
    </Link>
  );
}

export function ReviewsCoverage() {
  return (
    <section id="areas" aria-labelledby="reviews-title" className="py-16 md:py-24">
      <div className="container">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="reviews-title"
            eyebrow="Customer reviews"
            title="Trusted by local businesses"
            description="Rated 5.0 on Google by shop owners, offices and residents across NCR."
          />
          <div className="reveal md:mb-10">
            <RatingBadge />
          </div>
        </div>

        {verifiedTestimonials.length > 0 && <ReviewCards items={verifiedTestimonials} />}

        {/* Local service coverage */}
        <div className="mt-16">
          <h2 className="reveal mb-2 text-2xl font-bold md:text-3xl">Areas we serve</h2>
          <p className="reveal mb-8 text-muted-foreground">
            Free site surveys across Delhi NCR and Agra. Pick your city for local prices and response times.
          </p>
          <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => (
              <li key={city.slug} className="reveal">
                <div className="lift h-full rounded-xl border border-border bg-background p-5">
                  <Link href={`/areas/${city.slug}`} className="group flex items-center justify-between text-foreground hover:text-primary">
                    <span className="flex items-center gap-2 text-lg font-bold">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden />
                      {city.name}
                    </span>
                    <ArrowRight className="lift-icon h-4 w-4" aria-hidden />
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">Site survey: {city.surveyResponse.toLowerCase()}</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    <li>
                      <Link href={`/areas/${city.slug}#packages`} className="text-muted-foreground hover:text-primary">
                        CCTV installation in {city.name}
                      </Link>
                    </li>
                    <li>
                      <Link href={`/areas/${city.slug}#needs`} className="text-muted-foreground hover:text-primary">
                        Biometric attendance in {city.name}
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
