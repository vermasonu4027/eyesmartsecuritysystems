import Link from "next/link";
import { Plus } from "lucide-react";
import { faqs as allFaqs } from "@/data/faqs";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FAQ } from "@/types";

interface FAQAccordionProps {
  /** Show only FAQs flagged `homepage: true`, plus a link to /faqs. */
  homepage?: boolean;
  items?: FAQ[];
  title?: string;
  description?: string;
  id?: string;
  className?: string;
}

/**
 * Direct-answer FAQ block (server component). Native <details> so answers are in the HTML
 * for search and AI engines; the open/close height animation is pure CSS (.faq-item).
 */
export function FAQAccordion({
  homepage = false,
  items,
  title = "Frequently Asked Questions",
  description = "Straight answers on pricing, installation, coverage, AMC and repair.",
  id = "faq",
  className,
}: FAQAccordionProps) {
  const list = items ?? (homepage ? allFaqs.filter((f) => f.homepage) : allFaqs);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("bg-surface py-16 md:py-24", className)}>
      <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="reveal">
          <h2 id={`${id}-title`} className="text-3xl font-bold md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-muted-foreground">{description}</p>
          {homepage && (
            <Link href="/faqs" className={buttonVariants({ variant: "outline", className: "mt-6" })}>
              Read all FAQs
            </Link>
          )}
        </div>

        <div className="space-y-3">
          {list.map((faq) => (
            <details key={faq.question} className="faq-item reveal group rounded-xl border border-border bg-background">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-semibold text-foreground">
                <h3 className="text-base font-semibold md:text-lg">{faq.question}</h3>
                <Plus className="faq-icon mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
