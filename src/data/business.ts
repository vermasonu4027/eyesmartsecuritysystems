import { Business } from "@/types";

export const business: Business = {
  name: "Eye Smart Security Systems",
  displayName: "EYE SMART SECURITY SYSTEMS",
  tagline: "Protecting Delhi NCR Since 2013",
  phone: "+916307972402",
  phoneDisplay: "+91 63079 72402",
  whatsapp: "916307972402",
  email: "info@eyesmartsecuritysystems.com",
  address: {
    street: "Pragati Marg, Block C, Sector 81",
    city: "Noida",
    state: "Uttar Pradesh",
    postalCode: "201305",
    country: "India",
  },
  geo: {
    lat: 28.5491,
    lng: 77.4003,
  },
  hours: {
    weekdays: "Mon–Sat: 9:00 AM – 8:00 PM",
    emergency: "24/7 Emergency Support",
  },
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "20:00",
  },
  rating: {
    value: 5.0,
    count: 295,
  },
  serviceAreas: ["Delhi", "Noida", "Greater Noida", "Ghaziabad", "Gurgaon", "Faridabad", "Agra"],
  founded: 2013,
  socials: {
    facebook: "#", // TODO: add URL
    instagram: "#", // TODO: add URL
    google: "#", // TODO: add Google reviews URL
  },
} as const;

/** Where "Read our Google reviews" links go. Falls back to /contact (map + reviews) until the URL is set. */
export const googleReviewsUrl = business.socials.google !== "#" ? business.socials.google : "/contact";

export const yearsInBusiness = new Date().getFullYear() - business.founded;

export const businessDescription =
  "EYE SMART SECURITY SYSTEMS installs commercial CCTV, biometric attendance, access control and smart security for shops, offices and cafés across Delhi NCR and Agra since 2013. Free site survey, transparent quotes, 1–2 day installation and dedicated AMC & repair support from our Noida Sector 81 base.";
