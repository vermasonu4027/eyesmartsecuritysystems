import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Camera,
  Check,
  Coffee,
  Fingerprint,
  Headphones,
  Store,
  Video,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { coreServiceSlugs, services } from "@/data/services";
import { surveyHref } from "@/data/navigation";

const useCases = [
  {
    icon: Store,
    title: "Retail Shops",
    cta: "Plan my shop setup",
    pkg: "shop-cafe-4cam",
    points: [
      "Cash-counter HD / 4K clarity",
      "Entrance monitoring & face capture",
      "Theft deterrence with visible cameras",
      "Mobile live view from anywhere",
    ],
  },
  {
    icon: Building2,
    title: "Offices & Workspaces",
    cta: "Plan my office setup",
    pkg: "office-8cam-biometric",
    points: [
      "Biometric attendance & door access",
      "Multi-zone IP cameras across floors",
      "Structured cabling & intercom",
      "Multi-user app for managers",
    ],
  },
  {
    icon: Coffee,
    title: "Cafés & Restaurants",
    cta: "Plan my café setup",
    pkg: "shop-cafe-4cam",
    points: [
      "Kitchen & POS coverage",
      "Night-vision outdoor cameras",
      "Compact domes that suit the interior",
      "Footage for disputes & hygiene checks",
    ],
  },
];

const icons = { Camera, Fingerprint, Video, AlertTriangle, Headphones, Wrench } as const;

export function Solutions() {
  const core = coreServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="py-16 md:py-24">
      <div className="container">
        <SectionHeading
          id="solutions-title"
          eyebrow="Solutions by business type"
          title="Built for how your business actually runs"
          description="Every site is different. These are the setups we install most for shops, offices and cafés across Delhi NCR."
        />

        <RevealGroup className="grid gap-5 lg:grid-cols-3">
          {useCases.map(({ icon: Icon, title, points, pkg, cta }) => (
            <article
              key={title}
              className="lift reveal flex flex-col rounded-2xl border border-border bg-background p-6 md:p-7"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="text-xl font-bold md:text-2xl">{title}</h3>
              </div>
              <ul className="mb-6 space-y-2.5">
                {points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-foreground md:text-base">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={surveyHref({ pkg })}
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {cta}
                <ArrowRight className="lift-icon h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </RevealGroup>

        {/* Core capabilities: compact list (deliberately not another card grid) */}
        <div className="mt-14 rounded-2xl bg-surface p-6 md:p-8">
          <h3 className="mb-6 text-lg font-bold">Core services</h3>
          <RevealGroup as="ul" className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {core.map((service) => {
              const Icon = icons[service.icon as keyof typeof icons] ?? Camera;
              const href =
                service.slug === "amc-repair" ? surveyHref({ intent: "amc" }) : `/products#${service.slug}`;
              return (
                <li key={service.slug}>
                  <Link
                    href={href}
                    className="lift group flex items-start gap-3 rounded-lg p-3 text-foreground hover:bg-background hover:text-foreground"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <span>
                      <span className="flex items-center gap-1 font-semibold group-hover:text-primary">
                        {service.name}
                        <ArrowRight className="lift-icon h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span className="block text-sm text-muted-foreground">{service.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
