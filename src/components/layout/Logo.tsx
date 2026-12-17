export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex flex-col">
      <span className={`text-lg font-extrabold leading-tight tracking-tight ${tone === "light" ? "text-white" : "text-foreground"}`}>
        EYE <span className="text-primary">SMART</span>
      </span>
      <span className={`text-[10px] tracking-[0.25em] ${tone === "light" ? "text-slate-400" : "text-muted-foreground"}`}>
        SECURITY SYSTEMS
      </span>
    </span>
  );
}
