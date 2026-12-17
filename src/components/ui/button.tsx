import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "default" | "ghost" | "outline" | "white" | "outlineLight" | "whatsapp";
type Size = "sm" | "md" | "lg" | "icon";

const baseStyles =
  "press inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground",
  ghost: "text-foreground hover:bg-surface hover:text-foreground",
  outline: "border border-border bg-background text-foreground hover:bg-surface hover:text-foreground",
  /** High-contrast on green/dark backgrounds. */
  white: "bg-white text-green-800 hover:bg-green-50 hover:text-green-900 focus-visible:ring-white focus-visible:ring-offset-transparent",
  /** Outlined, for dark/green backgrounds. */
  outlineLight:
    "border border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white focus-visible:ring-white focus-visible:ring-offset-transparent",
  whatsapp: "bg-[#1fa855] text-white hover:bg-[#178a45] hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-base",
  lg: "px-6 py-3 text-base md:text-lg",
  icon: "h-10 w-10 px-0",
};

/** Button classes for links (`<Link className={buttonVariants(...)}>`), so no <a><button> nesting. */
export function buttonVariants({
  variant = "default",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(baseStyles, variants[variant], sizes[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", loading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
