import Link from "next/link";
import { MapPin } from "lucide-react";
import { cities } from "@/data/cities";

/** Internal links from products/blog to the city hubs ("We install this in: …"). */
export function CityLinksStrip({ label = "We install this in" }: { label?: string }) {
  return (
    <nav aria-label="Service areas" className="rounded-2xl border border-border bg-surface p-5">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
        <MapPin className="h-4 w-4 text-primary" aria-hidden />
        {label}:
      </p>
      <ul className="flex flex-wrap gap-2">
        {cities.map((city) => (
          <li key={city.slug}>
            <Link
              href={`/areas/${city.slug}`}
              className="press inline-flex rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground hover:border-primary hover:text-primary"
            >
              {city.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
