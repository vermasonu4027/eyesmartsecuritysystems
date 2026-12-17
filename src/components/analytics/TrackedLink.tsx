"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { track, type TrackEvent, type TrackParams } from "@/lib/analytics";

interface TrackedLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  event: TrackEvent;
  params?: TrackParams;
  children: ReactNode;
}

/**
 * A link that reports a lead-intent event (call / WhatsApp / survey) before navigating.
 * Internal hrefs use next/link; tel:, wa.me and other external links use a plain <a>.
 */
export function TrackedLink({ href, event, params, onClick, children, ...rest }: TrackedLinkProps) {
  const handleClick: AnchorHTMLAttributes<HTMLAnchorElement>["onClick"] = (e) => {
    track(event, params);
    onClick?.(e);
  };

  if (href.startsWith("/")) {
    return (
      <Link href={href} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={handleClick}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {children}
    </a>
  );
}
