import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "dark", id }: SectionHeadingProps) {
  return (
    <div className={cn("reveal mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className={cn("mb-2 text-sm font-semibold uppercase tracking-wider", tone === "light" ? "text-emerald-400" : "text-primary")}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn("text-3xl font-bold md:text-4xl", tone === "light" ? "text-white" : "text-foreground")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 text-base md:text-lg", tone === "light" ? "text-slate-300" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </div>
  );
}
