import { Testimonial } from "@/types";

// PLACEHOLDERS: these sample reviews are NOT real and are marked `verified: false`, so they never render.
// Replace them with real Google reviews (first name, locality, property type, date) and set `verified: true`.
export const testimonials: Testimonial[] = [
  {
    name: "Rohit Sharma",
    location: "Sector 62, Noida",
    city: "noida",
    propertyType: "Apartment",
    verified: false,
    rating: 5,
    text: "Eye Smart installed CCTV cameras throughout my apartment complex. The installation was professional and quick. Customer service is excellent—they respond immediately to any concerns.",
  },
  {
    name: "Priya Verma",
    location: "Indirapuram, Ghaziabad",
    city: "ghaziabad",
    propertyType: "Office",
    verified: false,
    rating: 5,
    text: "We trusted Eye Smart for biometric access control in our office. The system has been reliable and the team provided excellent training. Highly recommended for business security solutions.",
  },
  {
    name: "Rajesh Patel",
    location: "Greater Noida",
    city: "greater-noida",
    propertyType: "Office",
    verified: false,
    rating: 5,
    text: "Outstanding service from start to finish. They conducted a proper site survey, quoted fairly, and delivered professional installation. The post-installation support is just as good.",
  },
  {
    name: "Neha Singh",
    location: "Gurgaon",
    city: "gurgaon",
    propertyType: "Apartment",
    verified: false,
    rating: 5,
    text: "We installed a complete security system including CCTV, alarm, and video door phone. Eye Smart team coordinated everything perfectly and handled all electrical work professionally. Very satisfied with the quality.",
  },
  {
    name: "Amit Kumar",
    location: "Delhi (South Delhi)",
    city: "delhi",
    propertyType: "Retail Shop",
    verified: false,
    rating: 5,
    text: "As a shop owner, I was worried about security. Eye Smart recommended an IP camera system within my budget. The mobile app monitoring is fantastic—I can check my shop anytime from anywhere.",
  },
  {
    name: "Sunita Kapoor",
    location: "Faridabad",
    city: "faridabad",
    propertyType: "Factory",
    verified: false,
    rating: 5,
    text: "Factory security was our concern. Eye Smart installed PTZ cameras and a professional alarm system. They understand industrial needs and provide 24/7 support. Fantastic team!",
  },
];

export const verifiedTestimonials = testimonials.filter((t) => t.verified);
