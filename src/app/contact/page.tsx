import { Suspense } from "react";
import Link from "next/link";
import { Clock, MapPin, MessageSquare, Navigation, Phone, Star } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageHero } from "@/components/sections/PageHero";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business, googleReviewsUrl } from "@/data/business";
import { cities } from "@/data/cities";
import { faqs } from "@/data/faqs";
import { localBusinessSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Contact Us: Book a Free Site Survey",
  "Book a free CCTV & security site survey in Delhi NCR or Agra. Call +91 63079 72402, WhatsApp us, or send the form. Mon–Sat 9 AM – 8 PM, 24/7 emergency support.",
  "/contact"
);

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.name}, ${business.address.street}, ${business.address.city} ${business.address.postalCode}`
)}`;

export default function ContactPage() {
  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Hi, I need a security quote for my shop/office."
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />

      <PageHero
        title="Book a Free Site Survey"
        description="Tell us about your shop, office or café. We'll call you to fix a visit and send a clear, itemised quote."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <section id="quote" aria-labelledby="quote-title" className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-background p-6 md:p-8">
              <h2 id="quote-title" className="mb-1 text-2xl font-bold">Send us your details</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Only your name, mobile and city are required. Most requests get a call back the same working day.
              </p>
              <Suspense fallback={<div className="h-[640px] animate-pulse rounded-xl bg-surface" aria-hidden />}>
                <QuoteForm />
              </Suspense>
            </div>
          </section>

          <aside className="space-y-5" aria-label="Contact details">
            <div className="rounded-2xl border border-border p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                Call us
              </h2>
              <TrackedLink
                href={`tel:${business.phone}`}
                event="click_call"
                params={{ location: "contact" }}
                className="text-lg font-semibold text-primary hover:text-primary-hover"
              >
                {business.phoneDisplay}
              </TrackedLink>
            </div>

            <div className="rounded-2xl border border-border p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <MessageSquare className="h-5 w-5 text-primary" aria-hidden />
                WhatsApp
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">Quick replies, photos of your site welcome.</p>
              <TrackedLink
                href={whatsappLink}
                event="click_whatsapp"
                params={{ location: "contact" }}
                className={buttonVariants({ variant: "whatsapp" })}
              >
                Chat on WhatsApp
              </TrackedLink>
            </div>

            <div className="rounded-2xl border border-border p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <Clock className="h-5 w-5 text-primary" aria-hidden />
                Hours
              </h2>
              <p className="text-sm text-muted-foreground">{business.hours.weekdays}</p>
              <p className="text-sm font-semibold text-primary">{business.hours.emergency}</p>
            </div>

            <div className="rounded-2xl border border-border p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <Star className="h-5 w-5 text-primary" aria-hidden />
                Google reviews
              </h2>
              <p className="text-sm text-muted-foreground">
                Rated {business.rating.value.toFixed(1)} from {business.rating.count}+ reviews.
              </p>
              {googleReviewsUrl.startsWith("http") && (
                <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold">
                  Read or leave a review →
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>

      <section id="map" aria-labelledby="map-title" className="bg-surface py-14">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="map-title" className="mb-4 text-2xl font-bold md:text-3xl">Visit or find us</h2>
            <address className="flex gap-3 not-italic text-muted-foreground">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>
                {business.name}
                <br />
                {business.address.street}
                <br />
                {business.address.city}, {business.address.state} {business.address.postalCode}
              </span>
            </address>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ className: "mt-6" })}
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Get directions
            </a>
            <p className="mt-6 text-sm text-muted-foreground">
              We serve{" "}
              {cities.map((c, i) => (
                <span key={c.slug}>
                  <Link href={`/areas/${c.slug}`}>{c.name}</Link>
                  {i < cities.length - 2 ? ", " : i === cities.length - 2 ? " and " : "."}
                </span>
              ))}
            </p>
          </div>
          {process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ? (
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Eye Smart Security Systems on Google Maps"
                src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="contact-faq-title" className="py-16">
        <div className="container max-w-3xl">
          <h2 id="contact-faq-title" className="mb-6 text-2xl font-bold">Before you book</h2>
          <div className="space-y-3">
            {faqs
              .filter((f) => f.homepage)
              .slice(0, 3)
              .map((faq) => (
                <details key={faq.question} className="faq-item rounded-xl border border-border">
                  <summary className="cursor-pointer list-none p-4 font-semibold">{faq.question}</summary>
                  <p className="px-4 pb-4 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/faqs">View all FAQs →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
