import { SectionHeading } from "./SectionHeading";
import { PackageCards } from "@/components/pricing/PackageCards";
import { PackageTable } from "@/components/pricing/PackageTable";

export function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-surface py-16 md:py-24">
      <div className="container">
        <SectionHeading
          id="packages-title"
          eyebrow="Starter packages"
          title="Clear prices, installed in 1–2 days"
          description="Fixed starter kits for the most common setups. Every package starts with a free site survey, so the final quote matches your space."
        />
        <PackageCards />
        <PackageTable />
      </div>
    </section>
  );
}
