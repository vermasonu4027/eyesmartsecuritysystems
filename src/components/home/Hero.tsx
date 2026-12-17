import Image from "next/image";
import { CalendarCheck, MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import { CallbackForm } from "./CallbackForm";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/data/business";
import { surveyHref } from "@/data/navigation";

const tiles = [
  {
    src: "/images/cppluscctv/CP-URC-TC51PL3C.png",
    alt: "CP Plus 5MP bullet CCTV camera for shop entrances",
    label: "HD & 4K cameras",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/biometrics/realtime-face-attendance-system.png",
    alt: "Face and fingerprint attendance terminal for offices",
    label: "Biometric attendance",
    className: "",
  },
  {
    src: "/images/cppluscctv/CP-URC-DC24PL3C-L-V2.png",
    alt: "Compact dome camera for cafés and retail interiors",
    label: "Compact domes",
    className: "",
  },
  {
    src: "/images/biometrics/video-door-phone-kit.png",
    alt: "Video door phone kit for office reception",
    label: "Video door phones",
    className: "col-span-3",
  },
];

export function Hero() {
  const whatsappLink = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Hi, I'd like a free CCTV site survey for my shop/office."
  )}`;

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="hero-mesh absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="camera-grid absolute inset-0 -z-10" aria-hidden />

      <div className="container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-24">
        {/* Copy + 3-way lead capture: rendered statically (never animated: this is the LCP area) */}
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm">
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Since {business.founded} · 3,000+ Installations
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Smart Security for Delhi NCR{" "}
            <span className="text-emerald-400">Shops, Offices &amp; Cafés</span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-slate-300 md:text-lg">
            CCTV, biometric attendance and access control, installed in 1–2 days by certified
            technicians. Free site survey, transparent quotes and dedicated AMC &amp; repair support.
          </p>

          <div className="mt-8 max-w-xl rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
            <CallbackForm />

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <TrackedLink
                href={surveyHref()}
                event="click_survey"
                params={{ location: "hero" }}
                className={buttonVariants({ variant: "white", size: "lg", className: "w-full" })}
              >
                <CalendarCheck className="h-5 w-5" aria-hidden />
                Book Free Site Survey
              </TrackedLink>
              <TrackedLink
                href={whatsappLink}
                event="click_whatsapp"
                params={{ location: "hero" }}
                className={buttonVariants({ variant: "whatsapp", size: "lg", className: "w-full" })}
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                Chat on WhatsApp
              </TrackedLink>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              <strong className="text-white">{business.rating.value.toFixed(1)}</strong> on Google (
              {business.rating.count}+ reviews)
            </span>
            <TrackedLink
              href={`tel:${business.phone}`}
              event="click_call"
              params={{ location: "hero" }}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-emerald-300"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {business.phoneDisplay}
            </TrackedLink>
          </div>
        </div>

        {/* Real hardware collage (decorative: fades in on load, staggered on desktop via CSS delay) */}
        <div className="hidden grid-cols-3 grid-rows-[repeat(3,140px)] gap-3 sm:grid lg:h-[520px] lg:grid-rows-3">
          {tiles.map((tile, i) => (
            <figure
              key={tile.src}
              className={`zoom-on-hover relative overflow-hidden rounded-2xl border border-white/10 bg-white ${tile.className}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 40vw"
                priority={i === 0}
                className="img-fade object-contain p-6 pb-10"
                style={{ animationDelay: `${i * 60}ms` }}
              />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs text-slate-200">
                {tile.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
