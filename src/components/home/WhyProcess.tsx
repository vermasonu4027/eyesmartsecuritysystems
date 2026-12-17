import { BadgeCheck, FileText, ShieldCheck, Wrench } from "lucide-react";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { yearsInBusiness } from "@/data/business";

const reasons = [
  { icon: ShieldCheck, title: `${yearsInBusiness}+ years in NCR`, text: "Securing local shops, offices and cafés since 2013, with 3,000+ installations." },
  { icon: BadgeCheck, title: "Certified technicians", text: "Trained in-house teams install, configure and test every system." },
  { icon: FileText, title: "Transparent quotes", text: "Itemised quotes with published starter prices. No surprise add-ons." },
  { icon: Wrench, title: "Dedicated AMC & repair", text: "AMC plans and repair visits for your system, plus 24/7 emergency support." },
];

const steps = [
  { title: "Free site survey", text: "A technician visits, maps blind spots and checks cabling and power." },
  { title: "Custom quote", text: "An itemised quote and camera layout for your space and budget." },
  { title: "Clean 1–2 day install", text: "Neat cabling, configured recorder and every camera tested." },
  { title: "App training & 24/7 support", text: "We set up mobile view for you and stay on call afterwards." },
];

export function WhyProcess() {
  return (
    <section aria-labelledby="why-title" className="bg-slate-950 py-16 text-white md:py-24">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">Why Eye Smart</p>
            <h2 id="why-title" className="text-3xl font-bold md:text-4xl">
              A local team that installs it right and stays on call
            </h2>
            <p className="mt-4 text-slate-300">
              We&apos;re based in Noida Sector 81 and work only in Delhi NCR and Agra, so support is close
              by when you need it.
            </p>
          </div>
          <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal border-l-2 border-emerald-500/60 pl-4">
                <Icon className="mb-3 h-6 w-6 text-emerald-400" aria-hidden />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </li>
            ))}
          </RevealGroup>
        </div>

        {/* How we work: full 4-step stepper, never clipped */}
        <div className="mt-16 rounded-2xl bg-white/[0.04] p-6 md:p-10">
          <h2 className="reveal text-2xl font-bold md:text-3xl">How we work</h2>
          <div className="relative mt-8">
            <div aria-hidden className="draw-line absolute left-[12.5%] right-[12.5%] top-5 hidden h-0.5 bg-emerald-500/50 lg:block" />
            <RevealGroup as="ol" className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((step, i) => (
                <li key={step.title} className="reveal flex gap-4 lg:flex-col lg:items-center lg:text-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-bold text-slate-950 ring-4 ring-slate-950">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold md:text-lg">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{step.text}</p>
                  </div>
                </li>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
