import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { business, yearsInBusiness } from "@/data/business";

export const metadata: Metadata = buildMetadata(
  "About Us",
  "Learn about Eye Smart Security Systems, Delhi NCR's commercial security installer since 2013, with 3,000+ CCTV, biometric and access control installations for shops, offices and cafés.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Delhi NCR's Trusted Security Partner Since 2013"
        description="Since 2013, our Noida Sector 81 team has installed 3,000+ CCTV, biometric and access control systems for shops, offices and cafés across Delhi NCR and Agra."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        primaryCta={{
          label: "Book Free Site Survey",
          href: "/contact?intent=survey#quote",
        }}
      />

      <section className="py-20 md:py-32 bg-surface">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Our Story</h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            Founded in 2013, Eye Smart Security Systems began with a simple mission: to make professional-grade security affordable and accessible to every property owner in Delhi NCR.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            What started as a small team of passionate security experts has grown into Delhi NCR&apos;s most trusted security partner. Over the years, we&apos;ve completed 3,000+ installations for shops, offices, cafés and homes, earning the trust and confidence of our customers through reliability, transparency, and 24/7 support.
          </p>
        </div>
      </section>

      <section aria-label="Eye Smart in numbers" className="py-16">
        <div className="container">
          <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { value: "3,000+", label: "Installations" },
              { value: `${yearsInBusiness}+`, label: "Years in business" },
              { value: String(business.serviceAreas.length), label: "Cities served" },
              { value: `${business.rating.value.toFixed(1)}★`, label: `Google rating (${business.rating.count}+ reviews)` },
            ].map((stat) => (
              <div key={stat.label} className="reveal">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-4xl font-bold text-primary md:text-5xl">{stat.value}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TrustStrip />

      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-3">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">Integrity</h3>
              <p className="text-muted-foreground">We believe in honest pricing and transparent dealings with every client.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-3">✓</div>
              <h3 className="text-xl font-semibold mb-2">Reliability</h3>
              <p className="text-muted-foreground">Your security is our responsibility — 24/7 support, always there when you need us.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-3">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-muted-foreground">We stay current with the latest security technology to keep you protected.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
