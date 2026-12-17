import { Package } from "@/types";

/** Shown under every price table. Update whenever prices change. */
export const pricesUpdated = "December 2026";

export const GST_NOTE = "All prices exclude 18% GST. GST invoice provided.";

export const packages: Package[] = [
  {
    slug: "shop-cafe-4cam",
    name: "Shop & Café 4-Cam Kit",
    tagline: "Cash counter, entrance and floor covered",
    bestFor: "Retail shops, cafés, clinics, small showrooms",
    includes: [
      "4 × 2.4MP HD cameras with night vision",
      "4-channel DVR + 1TB storage",
      "Cabling + professional installation",
      "Mobile live view setup",
    ],
    basePrice: [18999, 24999],
    specs: {
      cameras: "4 HD cameras",
      resolution: "2.4MP Full HD",
      nightVision: "Yes, IR up to 20–30 m",
      mobileView: "Yes, Android & iOS",
      access: "—",
      warranty: "1 year",
      installTime: "1 day",
    },
  },
  {
    slug: "office-8cam-biometric",
    name: "Office 8-Cam + Biometric Kit",
    tagline: "Cameras, attendance and access in one install",
    bestFor: "Offices, co-working spaces, clinics, workshops",
    includes: [
      "8 IP cameras + NVR",
      "Biometric attendance & access control",
      "Mobile app setup for owners & managers",
      "Cabling + professional installation",
    ],
    basePrice: [64999, 99000],
    popular: true,
    specs: {
      cameras: "8 IP cameras",
      resolution: "HD IP",
      nightVision: "Yes, IR",
      mobileView: "Yes, multi-user app",
      access: "Biometric attendance + door access",
      warranty: "1 year",
      installTime: "1–2 days",
    },
  },
  {
    slug: "custom-multi-floor",
    name: "Custom Multi-Floor / Warehouse",
    tagline: "Designed after a free site survey",
    bestFor: "Multi-floor offices, warehouses, factories, hotels",
    includes: [
      "Free on-site survey & camera layout plan",
      "Enterprise NVR, PTZ & long-range cameras",
      "Access control, alarms & intercom as needed",
      "AMC options for ongoing support",
    ],
    basePrice: null,
    specs: {
      cameras: "As surveyed",
      resolution: "HD to 4K IP, as surveyed",
      nightVision: "Yes, full-colour options",
      mobileView: "Yes, multi-site",
      access: "As required",
      warranty: "Per equipment",
      installTime: "Per scope",
    },
  },
];

export const amcNote = "AMC covers periodic health checks, cleaning, DVR/NVR checks and priority repair visits.";
