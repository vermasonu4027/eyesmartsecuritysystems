import { SITE_URL } from "@/lib/constants";
import { business, businessDescription } from "@/data/business";
import { packages, GST_NOTE } from "@/data/packages";
import { priceFor } from "@/lib/pricing";
import type { City } from "@/types";

export const BUSINESS_ID = `${SITE_URL}/#business`;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface ArticleSchema {
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  url: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

/**
 * Generate BreadcrumbList schema
 */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate Article schema for blog posts
 */
export function articleSchema(data: ArticleSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: data.title,
    description: data.description,
    image: data.image ? `${SITE_URL}${data.image}` : undefined,
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    author: data.author
      ? {
          "@type": "Person",
          name: data.author,
        }
      : undefined,
    url: data.url,
    publisher: {
      "@type": "Organization",
      name: "Eye Smart Security Systems",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}

/**
 * Generate FAQPage schema
 */
export function faqSchema(faqs: FAQItem[], pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/<[^>]*>/g, ""), // Strip HTML for plain text
      },
    })),
  };
}

/**
 * Helper to create JSON-LD script element
 */
export function createJsonLdScript(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data),
  };
}

/**
 * LocalBusiness for the whole site (single source; used on / and /contact).
 * Deliberately no aggregateRating: self-serving review markup is ineligible for rich results.
 */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: business.displayName,
    alternateName: business.name,
    description: businessDescription,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: business.phone,
    email: business.email,
    foundingDate: String(business.founded),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.openingHours.days,
        opens: business.openingHours.opens,
        closes: business.openingHours.closes,
      },
    ],
    areaServed: business.serviceAreas.map((name) => ({ "@type": "City", name })),
    knowsAbout: [
      "CCTV installation",
      "IP camera systems",
      "Biometric attendance",
      "Access control",
      "Video door phones",
      "Intruder alarms",
      "Intercom & EPABX",
      "CCTV AMC and repair",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: business.phone,
      email: business.email,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  };
}

/** Security installation Service with package offers, optionally priced for one city. */
export function serviceSchema(city?: City, url: string = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    serviceType: "CCTV & security system installation",
    name: city ? `CCTV & Security Installation in ${city.name}` : "Commercial CCTV & Security Installation",
    provider: { "@id": BUSINESS_ID },
    areaServed: city
      ? { "@type": "City", name: city.name }
      : business.serviceAreas.map((name) => ({ "@type": "City", name })),
    url,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Starter packages",
      itemListElement: packages.map((pkg) => {
        const range = priceFor(pkg, city);
        return {
          "@type": "Offer",
          name: pkg.name,
          description: `${pkg.includes.join(", ")}. ${GST_NOTE}`,
          ...(range && {
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: range[0],
              maxPrice: range[1],
              valueAddedTaxIncluded: false,
            },
          }),
        };
      }),
    },
  };
}
