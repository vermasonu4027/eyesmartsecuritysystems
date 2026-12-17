import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { cities } from "@/data/cities";
import { packages } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";
import { formatINR, priceFor } from "@/lib/pricing";

export const metadata = buildMetadata(
  "Service Areas: CCTV & Security Installation in Delhi NCR & Agra",
  "CCTV, biometric attendance and access control installation in Delhi, Noida, Greater Noida, Ghaziabad, Gurgaon, Faridabad and Agra. Local prices and site survey times for each city.",
  "/areas"
);

export default function AreasPage() {
  const starter = packages[0];

  return (
    <>
      <PageHero
        title="Service areas"
        description="Free site surveys across Delhi NCR and Agra. Choose your city for local prices, response times and FAQs."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Service Areas" }]}
        align="left"
      />

      <section className="py-16 md:py-20">
        <div className="container">
          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => {
              const from = priceFor(starter, city);
              return (
                <li key={city.slug} className="reveal">
                  <Link
                    href={`/areas/${city.slug}`}
                    className="lift group flex h-full flex-col rounded-2xl border border-border bg-background p-6 text-foreground hover:border-primary hover:text-foreground"
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-xl font-bold">
                        <MapPin className="h-5 w-5 text-primary" aria-hidden />
                        {city.name}
                      </span>
                      <ArrowRight className="lift-icon h-5 w-5 text-primary" aria-hidden />
                    </span>
                    <span className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" aria-hidden />
                      Site survey: {city.surveyResponse.toLowerCase()}
                    </span>
                    {from && (
                      <span className="mt-1 text-sm text-muted-foreground">
                        4-camera kit from <strong className="text-foreground">{formatINR(from[0])}</strong> + GST
                      </span>
                    )}
                    {city.travelNote && <span className="mt-3 text-xs text-muted-foreground">{city.travelNote}</span>}
                  </Link>
                </li>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
