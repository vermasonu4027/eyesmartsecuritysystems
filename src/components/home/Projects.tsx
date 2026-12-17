import Image from "next/image";
import { Camera, Clock, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { getCity } from "@/data/cities";
import { verifiedProjects } from "@/data/projects";
import type { Project } from "@/types";

/** Proof of work. Renders nothing until real, verified projects exist in src/data/projects.ts. */
export function Projects({ items = verifiedProjects, cityName }: { items?: Project[]; cityName?: string }) {
  if (items.length === 0) return null;

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 md:py-24">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Recent installations"
          title={cityName ? `Recent jobs in ${cityName}` : "Recent installations across NCR"}
          description="Real systems we've installed for local businesses, most finished in 1–2 days."
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((p) => (
            <article key={`${p.city}-${p.title}`} className="lift zoom-on-hover reveal overflow-hidden rounded-2xl border border-border bg-background">
              {p.image && (
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image src={p.image} alt={`${p.title}, ${p.locality}`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
              )}
              <div className="p-5">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">{p.propertyType}</p>
                <h3 className="text-base font-bold">{p.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {p.locality}, {getCity(p.city)?.name ?? p.city}
                  </li>
                  <li className="flex items-center gap-2">
                    <Camera className="h-4 w-4" aria-hidden />
                    {p.cameras} cameras · {p.system}
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4" aria-hidden />
                    Installed in {p.turnaround}
                  </li>
                </ul>
              </div>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
