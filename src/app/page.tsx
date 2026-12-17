import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Solutions } from "@/components/home/Solutions";
import { Packages } from "@/components/home/Packages";
import { Projects } from "@/components/home/Projects";
import { WhyProcess } from "@/components/home/WhyProcess";
import { ReviewsCoverage } from "@/components/home/ReviewsCoverage";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { faqs } from "@/data/faqs";
import { SITE_URL } from "@/lib/constants";
import { faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";

export default function HomePage() {
  const homepageFaqs = faqs.filter((f) => f.homepage);
  const jsonLd = [
    localBusinessSchema(),
    serviceSchema(undefined, SITE_URL),
    faqSchema(
      homepageFaqs.map((f) => ({ q: f.question, a: f.answer })),
      SITE_URL
    ),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustStrip />
      <Solutions />
      <Packages />
      <Projects />
      <WhyProcess />
      <ReviewsCoverage />
      <FAQAccordion homepage />
      <CTABanner />
    </>
  );
}
