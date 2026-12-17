export interface Business {
  name: string;
  displayName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  geo: {
    lat: number;
    lng: number;
  };
  hours: {
    weekdays: string;
    emergency: string;
  };
  /** Machine-readable opening hours (schema.org). */
  openingHours: {
    days: string[];
    opens: string;
    closes: string;
  };
  /** Shown on the page only. Never emitted as aggregateRating in JSON-LD. */
  rating: {
    value: number;
    count: number;
  };
  serviceAreas: string[];
  founded: number;
  socials: {
    facebook: string;
    instagram: string;
    google: string;
  };
}

export interface Service {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  brand: string;
  shortDescription: string;
  features: string[];
  specifications?: ProductSpecification[];
  image?: string;
}

export interface ProductCategory {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
  products: Product[];
}

export type PropertyType = "Retail Shop" | "Office" | "Café / Restaurant" | "Apartment" | "Factory" | "Warehouse" | "Showroom";

export interface Testimonial {
  name: string;
  location?: string;
  /** City slug from src/data/cities.ts, used to show the review on that city's page. */
  city?: string;
  propertyType?: PropertyType;
  rating: number;
  text: string;
  /** ISO date the review was posted. */
  date?: string;
  /** Only reviews copied from a real source (e.g. Google) may be `true`. Unverified reviews never render. */
  verified: boolean;
}

export interface Project {
  title: string;
  /** City slug from src/data/cities.ts */
  city: string;
  locality: string;
  propertyType: PropertyType;
  cameras: number;
  system: string;
  turnaround: string;
  image?: string;
  /** Only real, completed jobs may be `true`. Unverified projects never render. */
  verified: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
  /** Shown in the homepage FAQ block. */
  homepage?: boolean;
}

export interface Package {
  slug: string;
  name: string;
  tagline: string;
  bestFor: string;
  includes: string[];
  /** NCR base price range in INR, excluding GST. `null` = quote after site survey. */
  basePrice: [number, number] | null;
  popular?: boolean;
  specs: {
    cameras: string;
    resolution: string;
    nightVision: string;
    mobileView: string;
    access: string;
    warranty: string;
    installTime: string;
  };
}

export interface City {
  slug: string;
  name: string;
  /** Added to every package price in this city (INR, excl. GST). */
  priceDelta: number;
  surveyResponse: "Same day" | "Next day" | "2–3 days";
  travelNote?: string;
  /** AMC range for a 4-camera system, INR per year, excl. GST. */
  amcRange: [number, number];
  /** Repair visit charge in INR, or `null` when it is quoted on request. */
  repairVisit: number | null;
  intro: string;
  needs: { title: string; text: string }[];
  faqs: FAQ[];
  nearby: string[];
  /** false until the business owner has approved this city's copy. */
  reviewed: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  coverImage: string;
  author?: string;
  content: string;
  readingTime?: number;
  faqs?: Array<{ q: string; a: string }>;
}

export interface BlogFrontmatter {
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  coverImage: string;
  author?: string;
}
