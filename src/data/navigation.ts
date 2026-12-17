import { verifiedProjects } from "@/data/projects";

export interface NavItem {
  label: string;
  href: string;
}

/** Header navigation. "Projects" only appears once at least one real project is verified. */
export const mainNav: NavItem[] = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Packages", href: "/#packages" },
  ...(verifiedProjects.length > 0 ? [{ label: "Projects", href: "/#projects" }] : []),
  { label: "Areas", href: "/areas" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Service Areas", href: "/areas" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "CCTV Surveillance", href: "/products#cctv-surveillance" },
    { label: "Biometric & Access Control", href: "/products#biometric-access" },
    { label: "Video Door Phones", href: "/products#video-door-phones" },
    { label: "Intruder Alarms", href: "/products#alarm-intruder" },
    { label: "Intercom & EPABX", href: "/products#intercom-epabx" },
    { label: "AMC & Repair", href: "/contact?intent=amc#quote" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ],
};

/** Builds the "Book Free Site Survey" link, prefilling the quote form. */
export function surveyHref(opts: { pkg?: string; city?: string; intent?: string } = {}) {
  const params = new URLSearchParams({ intent: opts.intent ?? "survey" });
  if (opts.pkg) params.set("pkg", opts.pkg);
  if (opts.city) params.set("city", opts.city);
  return `/contact?${params.toString()}#quote`;
}
