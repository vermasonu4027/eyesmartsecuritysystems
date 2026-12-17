import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/data/business";
import { mainNav, surveyHref } from "@/data/navigation";

export function Header() {
  return (
    <>
      {/* Utility bar: consistent NAP + hours, matching the Google Business Profile */}
      <div className="hidden bg-slate-950 text-slate-200 md:block">
        <div className="container flex items-center justify-between gap-4 py-2 text-xs lg:text-sm">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Serving Delhi NCR &amp; Agra</span>
            <span aria-hidden className="text-slate-500">·</span>
            <span>Mon–Sat 9 AM – 8 PM</span>
            <span aria-hidden className="text-slate-500">·</span>
            <span className="font-medium text-emerald-400">{business.hours.emergency}</span>
          </p>
          <Link
            href="/contact#map"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Get Directions
          </Link>
        </div>
      </div>

      <header className="header-raise sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
        <div className="container flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-foreground" aria-label="Eye Smart Security Systems home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-underline py-1 text-sm font-medium text-foreground hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <TrackedLink
              href={`tel:${business.phone}`}
              event="click_call"
              params={{ location: "header" }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden />
              {business.phoneDisplay}
            </TrackedLink>
            <TrackedLink
              href={surveyHref()}
              event="click_survey"
              params={{ location: "header" }}
              className={buttonVariants({ size: "sm" })}
            >
              Book Free Site Survey
            </TrackedLink>
          </div>

          <MobileNav />
        </div>
      </header>
    </>
  );
}
