import Link from "next/link";
import { packages, pricesUpdated, GST_NOTE } from "@/data/packages";
import { priceFor, formatRange } from "@/lib/pricing";
import type { City } from "@/types";

const rows: { label: string; key: keyof (typeof packages)[number]["specs"] }[] = [
  { label: "Camera count", key: "cameras" },
  { label: "Resolution", key: "resolution" },
  { label: "Night vision", key: "nightVision" },
  { label: "Mobile view", key: "mobileView" },
  { label: "Attendance / access", key: "access" },
  { label: "Warranty", key: "warranty" },
  { label: "Installation time", key: "installTime" },
];

/** Semantic comparison table: easy to scan and easy for search/AI engines to extract. */
export function PackageTable({ city }: { city?: City }) {
  const where = city ? city.name : "Delhi NCR";
  return (
    <div className="reveal mt-12">
      <div className="table-scroll overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="px-5 pt-5 pb-3 text-left">
            <span className="block text-lg font-bold text-foreground">Compare packages ({where})</span>
            <span className="block text-sm text-muted-foreground">
              {GST_NOTE} Prices last updated {pricesUpdated}.
            </span>
          </caption>
          <thead>
            <tr className="border-y border-border bg-surface">
              <th scope="col" className="sticky left-0 z-10 bg-surface px-5 py-3 font-semibold">
                Feature
              </th>
              {packages.map((pkg) => (
                <th key={pkg.slug} scope="col" className="px-5 py-3 font-semibold">
                  {pkg.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border transition-colors hover:bg-surface/70">
              <th scope="row" className="sticky left-0 z-10 bg-background px-5 py-3 font-medium">
                Price (+ GST)
              </th>
              {packages.map((pkg) => {
                const range = priceFor(pkg, city);
                return (
                  <td key={pkg.slug} className="px-5 py-3 font-semibold text-foreground">
                    {range ? formatRange(range) : "Quote after survey"}
                  </td>
                );
              })}
            </tr>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-border last:border-0 transition-colors hover:bg-surface/70">
                <th scope="row" className="sticky left-0 z-10 bg-background px-5 py-3 font-medium">
                  {row.label}
                </th>
                {packages.map((pkg) => (
                  <td key={pkg.slug} className="px-5 py-3 text-muted-foreground">
                    {pkg.specs[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {city
          ? city.priceDelta > 0
            ? `${city.name} prices include a ₹${city.priceDelta.toLocaleString("en-IN")} travel charge over our base NCR price. `
            : `${city.name} is priced at our base NCR rate. `
          : "Base prices for Delhi, Noida, Greater Noida & Ghaziabad. Gurgaon +₹1,000, Faridabad +₹500, Agra +₹3,000. "}
        <Link href="/areas" className="underline">
          See prices by city
        </Link>
        . 1-year warranty on hardware.
      </p>
    </div>
  );
}
