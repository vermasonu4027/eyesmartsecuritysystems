import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { business } from "@/data/business";
import { cities } from "@/data/cities";
import { footerNav } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 pb-20 text-slate-300 md:pb-0">
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* NAP: must match the Google Business Profile exactly */}
          <div className="lg:col-span-2">
            <Logo tone="light" />
            <address className="mt-5 space-y-3 text-sm not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                <span>
                  {business.name}
                  <br />
                  {business.address.street}, {business.address.city}, {business.address.state}{" "}
                  {business.address.postalCode}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                <TrackedLink
                  href={`tel:${business.phone}`}
                  event="click_call"
                  params={{ location: "footer" }}
                  className="text-slate-200 hover:text-white"
                >
                  {business.phoneDisplay}
                </TrackedLink>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                <a href={`mailto:${business.email}`} className="text-slate-200 hover:text-white">
                  {business.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                <span>
                  {business.hours.weekdays}
                  <br />
                  <span className="text-emerald-400">{business.hours.emergency}</span>
                </span>
              </p>
            </address>
            <Link
              href="/contact#map"
              className="mt-4 inline-flex text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Map &amp; directions →
            </Link>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Quick links</h2>
            <ul className="space-y-2 text-sm">
              {footerNav.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Services</h2>
            <ul className="space-y-2 text-sm">
              {footerNav.services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Service areas</h2>
            <ul className="space-y-2 text-sm">
              {cities.map((city) => (
                <li key={city.slug}>
                  <Link href={`/areas/${city.slug}`} className="text-slate-400 hover:text-white">
                    CCTV in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-400 md:flex-row">
          <p>
            © {year} {business.name}. All rights reserved. Prices exclude 18% GST.
          </p>
          <div className="flex gap-6">
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="text-slate-400 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
