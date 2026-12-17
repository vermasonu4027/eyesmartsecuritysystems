"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { DESKTOP_MOTION_QUERY, STAGGER_MAX, STAGGER_STEP, duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Element type for the wrapper. */
  as?: "div" | "ul" | "ol";
  /** Vertical offset in px for the desktop reveal (max 24). */
  distance?: number;
}

/**
 * Desktop-only expressive reveal: staggers direct children in as they scroll into view.
 * - Server-rendered children stay fully visible in the HTML (no opacity:0 shipped).
 * - framer-motion's DOM animator is imported lazily, only when the desktop media query
 *   matches, so phones never download it.
 * - Children already on screen when JS runs are left alone (no flash).
 */
export function RevealGroup({ children, className, as = "div", distance = 16 }: RevealGroupProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !window.matchMedia(DESKTOP_MOTION_QUERY).matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    const items = Array.from(root.children) as HTMLElement[];
    const pending = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    if (pending.length === 0) return;

    const y = Math.min(distance, 24);
    pending.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = `translateY(${y}px)`;
    });

    import("framer-motion/dom").then(({ animate, inView }) => {
      if (cancelled) return;
      stop = inView(
        root,
        () => {
          pending.forEach((el, i) => {
            animate(
              el,
              { opacity: 1, transform: "translateY(0px)" },
              {
                duration: duration.slow,
                ease: ease.out as unknown as [number, number, number, number],
                delay: Math.min(i * STAGGER_STEP, STAGGER_MAX),
              }
            );
          });
        },
        { amount: 0.15 }
      );
    });

    return () => {
      cancelled = true;
      stop?.();
      pending.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
      });
    };
  }, [distance]);

  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={cn(className)} data-reveal-group="">
      {children}
    </Tag>
  );
}
