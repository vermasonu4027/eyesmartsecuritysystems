import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, Check, MessageCircle, Phone, Wrench } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Projects } from "@/components/home/Projects";
import { ReviewCards, RatingBadge } from "@/components/home/ReviewsCoverage";
import { SectionHeading } from "@/components/home/SectionHeading";
import { PackageCards } from "@/components/pricing/PackageCards";
import { PackageTable } from "@/components/pricing/PackageTable";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/data/business";
import { cities, getCity } from "@/data/cities";
import { surveyHref } from "@/data/navigation";
import { verifiedProjects } from "@/data/projects";
import { packages } from "@/data/packages";
import { verifiedTestimonials } from "@/data/testimonials";
import { SITE_URL } from "@/lib/constants";
import { formatINR, formatRange } from "@/lib/pricing";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return buildMetadata(
    `CCTV & Security Installation in ${city.name}`,
    `CCTV, biometric attendance & access control for shops, offices and cafés in ${city.name}. 4-camera kit from ${formatINR((packages[0].basePrice?.[0] ?? 0) + city.priceDelta)} + GST, site survey ${city.surveyResponse.toLowerCase()}, AMC & repair.`,
    `/areas/${city.slug}`
  );
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  if (process.env.NODE_ENV !== "production" && (!city.intro || city.needs.length < 2 || city.faqs.length < 2)) {
    console.warn(`[areas/${city.slug}] thin content: add a unique intro, needs and FAQs (doorway-page risk).`);
  }

  const url = `${SITE_URL}/areas/${city.slug}`;
  const cityProjects = verifiedProjects.filter((p) => p.city === city.slug);
  const cityReviews = verifiedTestimonials.filter((t) => t.city === city.slug);
  const nearby = city.nearby.map(getCity).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like a free CCTV site survey in ${city.name}.`
  )}`;

  const jsonLd = [
    serviceSchema(city, url),
    faqSchema(
      city.faqs.map((f) => ({ q: f.question, a: f.answer })),
      url
    ),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow={`Site survey: ${city.surveyResponse.toLowerCase()}`}
        title={`CCTV & Security Installation in ${city.name}`}
        description={city.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/areas" },
          { label: city.name },
        ]}
        align="left"
      >
        <div className="flex flex-wrap gap-3">
          <TrackedLink
            href={surveyHref({ city: city.slug })}
            event="click_survey"
            params={{ location: "city_page", city: city.slug }}
            className={buttonVariants({ variant: "white", size: "lg" })}
          >
            Book Free Site Survey
          </TrackedLink>
          <TrackedLink
            href={`tel:${business.phone}`}
            event="click_call"
            params={{ location: "city_page", city: city.slug }}
            className={buttonVariants({ variant: "outlineLight", size: "lg" })}
          >
            <Phone className="h-5 w-5" aria-hidden /> {business.phoneDisplay}
          </TrackedLink>
          <TrackedLink
            href={whatsappLink}
            event="click_whatsapp"
            params={{ location: "city_page", city: city.slug }}
            className={buttonVariants({ variant: "whatsapp", size: "lg" })}
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
          </TrackedLink>
        </div>
      </PageHero>

      {/* Local needs */}
      <section id="needs" aria-labelledby="needs-title" className="py-16 md:py-20">
        <div className="container">
          <SectionHeading id="needs-title" eyebrow={`Security in ${city.name}`} title={`What ${city.name} businesses ask us for`} />
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {city.needs.map((need) => (
              <article key={need.title} className="reveal rounded-2xl border border-border bg-background p-6">
                <h3 className="text-lg font-bold">{need.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{need.text}</p>
              </article>
            ))}
          </RevealGroup>

          <div className="reveal mt-8 grid gap-4 rounded-2xl bg-surface p-6 md:grid-cols-2">
            <p className="flex gap-3">
              <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>
                <strong>Site survey in {city.name}: {city.surveyResponse.toLowerCase()}.</strong>{" "}
                {city.travelNote ?? `Our team covers ${city.name} from our Noida Sector 81 office.`}
              </span>
            </p>
            <p className="flex gap-3">
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>
                <strong>AMC (4 cameras):</strong> {formatRange(city.amcRange)}/year + GST.{" "}
                <strong>Repair visit:</strong>{" "}
                {city.repairVisit ? `${formatINR(city.repairVisit)} + GST` : "quoted on request"}.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* City-priced packages */}
      <section id="packages" aria-labelledby="city-packages-title" className="bg-surface py-16 md:py-20">
        <div className="container">
          <SectionHeading
            id="city-packages-title"
            eyebrow="Packages & prices"
            title={`CCTV packages in ${city.name}`}
            description={
              city.priceDelta > 0
                ? `Prices for ${city.name} include a ${formatINR(city.priceDelta)} travel charge.`
                : `${city.name} is priced at our base Delhi NCR rate.`
            }
          />
          <PackageCards city={city} />
          <PackageTable city={city} />
        </div>
      </section>

      <Projects items={cityProjects} cityName={city.name} />

      <section aria-labelledby="city-reviews-title" className="py-16 md:py-20">
        <div className="container">
          <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="city-reviews-title" eyebrow="Reviews" title="What customers say" />
            <div className="md:mb-10">
              <RatingBadge />
            </div>
          </div>
          {cityReviews.length > 0 ? (
            <ReviewCards items={cityReviews} />
          ) : (
            <p className="text-muted-foreground">
              See all our Google reviews from customers across Delhi NCR and Agra.
            </p>
          )}
        </div>
      </section>

      <FAQAccordion
        id="city-faq"
        items={city.faqs}
        title={`${city.name} FAQs`}
        description={`Common questions from businesses in ${city.name}.`}
      />

      {/* Internal links */}
      <section aria-label="Related" className="py-12">
        <div className="container grid gap-8 md:grid-cols-2">
          {nearby.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-bold">Nearby areas</h2>
              <ul className="flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/areas/${n.slug}`} className="press inline-flex rounded-full border border-border px-4 py-1.5 text-sm text-foreground hover:border-primary hover:text-primary">
                      CCTV in {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="mb-3 text-lg font-bold">Explore</h2>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/products#cctv-surveillance", label: "CCTV cameras we install" },
                { href: "/products#biometric-access", label: "Biometric & access control" },
                { href: "/blog/cctv-installation-cost-noida-delhi-ncr", label: "CCTV installation cost guide" },
                { href: "/blog/how-many-cctv-cameras-do-you-need", label: "How many cameras do you need?" },
              ].map((l) => (
                <li key={l.href} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden />
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready to secure your ${city.name} shop, office or café?`}
        city={city.slug}
      />
    </>
  );
}
