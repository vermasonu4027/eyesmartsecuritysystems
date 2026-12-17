import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";
import { surveyHref } from "@/data/navigation";

export const metadata: Metadata = buildMetadata(
  "Frequently Asked Questions",
  "Browse all FAQs about our CCTV camera installation, biometric systems, security solutions, and support services across Delhi NCR.",
  "/faqs"
);

export default function FAQsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqs.map((f) => ({ q: f.question, a: f.answer })), `${SITE_URL}/faqs`)),
        }}
      />
      <PageHero
        title="Frequently Asked Questions"
        description="Everything you need to know about our security systems, installation, and support"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
        image={{
          src: "/images/bgCover/faqs_bg.jpg",
          alt: "FAQs hero background",
        }}
        primaryCta={{
          label: "Book Free Site Survey",
          href: surveyHref(),
        }}
        secondaryCta={{
          label: "Call Now",
          href: "tel:+916307972402",
        }}
      />

      <FAQAccordion title="All questions" description="Pricing, installation, coverage, AMC, repair and how CCTV works." />
      <CTABanner />
    </>
  );
}
