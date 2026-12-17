import { City } from "@/types";

/**
 * City hub content. Every city MUST have its own intro, needs and FAQs: pages that only
 * swap the city name are treated by Google as doorway pages.
 * `reviewed: false` = drafted copy awaiting the business owner's approval (see docs/content-intake.md).
 */
export const cities: City[] = [
  {
    slug: "noida",
    name: "Noida",
    priceDelta: 0,
    surveyResponse: "Same day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "Our office is in Sector 81, Noida, so this is where we are fastest. Shops in Sector 18 and the Atta market, IT offices along the Noida Expressway and Sector 62, and cafés across the city get a same-day site survey and usually a 1-day install for a 4-camera system.",
    needs: [
      {
        title: "Market shops with heavy footfall",
        text: "Cash-counter cameras with clear face capture at the entrance, plus mobile live view so owners can check the shop from home.",
      },
      {
        title: "IT & corporate offices",
        text: "IP cameras across floors, biometric attendance for shift staff and door access for server rooms and cabins.",
      },
      {
        title: "Cafés & cloud kitchens",
        text: "Kitchen, POS and seating coverage with compact dome cameras that suit the interior.",
      },
    ],
    faqs: [
      {
        question: "How quickly can you visit my shop or office in Noida?",
        answer:
          "Same day in most of Noida. We are based in Sector 81, so a technician can usually do the free site survey the day you call, and a 4-camera installation typically finishes in 1 day.",
      },
      {
        question: "Do you repair existing CCTV and DVRs in Noida?",
        answer:
          "Yes. A repair visit in Noida costs ₹499 + GST, and we service most brands including CP Plus, Hikvision and Dahua. If you need regular servicing, our AMC for a 4-camera system is ₹2,999–₹4,999 per year + GST.",
      },
    ],
    nearby: ["greater-noida", "ghaziabad", "delhi"],
    reviewed: false,
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    priceDelta: 0,
    surveyResponse: "Same day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "Greater Noida has wide commercial plots, new office blocks along Knowledge Park and Pari Chowk, and many standalone shops and warehouses. Its large open areas need cameras with longer night-vision range and careful cable routing, which we plan during a same-day site survey from our Sector 81 base.",
    needs: [
      {
        title: "Warehouses & industrial units",
        text: "Long-range bullet cameras for boundaries and loading bays, with enough storage to keep weeks of footage.",
      },
      {
        title: "Institutes & offices",
        text: "Biometric attendance for staff and multi-zone IP cameras for corridors, labs and reception.",
      },
      {
        title: "Standalone shops",
        text: "Entrance and counter cameras with night vision for shops that stay shut overnight.",
      },
    ],
    faqs: [
      {
        question: "Do you cover warehouses and large plots in Greater Noida?",
        answer:
          "Yes. We survey the site first, then plan camera positions, cable runs and recorder storage for the whole boundary. Larger sites are quoted under our custom multi-floor / warehouse package after the free survey.",
      },
      {
        question: "Is there an extra visit charge for Greater Noida?",
        answer:
          "No. Greater Noida is priced the same as Noida and Delhi, and site surveys are usually same day.",
      },
    ],
    nearby: ["noida", "ghaziabad", "delhi"],
    reviewed: false,
  },
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    priceDelta: 0,
    surveyResponse: "Same day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "From retail strips in Indirapuram, Vaishali and Raj Nagar Extension to small factories in the industrial areas, Ghaziabad businesses often need cameras that keep recording through power cuts. We pair every recorder with the right UPS or inverter connection and offer same-day site surveys.",
    needs: [
      {
        title: "Shops in busy markets",
        text: "Counter and entrance coverage with clear night footage, plus mobile alerts outside business hours.",
      },
      {
        title: "Small factories & workshops",
        text: "Gate, shop-floor and store-room cameras with biometric attendance for workers.",
      },
      {
        title: "Recording through power cuts",
        text: "DVR/NVR and cameras wired to UPS or inverter backup so recording doesn't stop when the power does.",
      },
    ],
    faqs: [
      {
        question: "Will my CCTV keep recording during power cuts in Ghaziabad?",
        answer:
          "Yes, if the recorder and cameras are on backup. During installation we connect the DVR/NVR and camera power supply to your UPS or inverter so recording continues through outages.",
      },
      {
        question: "How fast can you install CCTV in Ghaziabad?",
        answer:
          "Site surveys are usually same day. A 4-camera shop kit is typically installed in 1 day, and an 8-camera office kit with biometric attendance in 1–2 days.",
      },
    ],
    nearby: ["noida", "delhi", "greater-noida"],
    reviewed: false,
  },
  {
    slug: "delhi",
    name: "Delhi",
    priceDelta: 0,
    surveyResponse: "Next day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "Delhi's shops are often compact, multi-level and in crowded markets, so camera placement matters more than camera count. We cover markets and offices across East, South and Central Delhi with next-day site surveys, and plan coverage that keeps the counter, stairs and storage visible.",
    needs: [
      {
        title: "Compact market shops",
        text: "Wide-angle cameras that cover a small floor and the stairs without blind spots, with audio at the counter if needed.",
      },
      {
        title: "Showrooms & boutiques",
        text: "Discreet dome cameras that keep the display looking clean while recording the entrance and trial areas legally.",
      },
      {
        title: "Small offices",
        text: "Biometric attendance and a handful of IP cameras on one app for owners who manage remotely.",
      },
    ],
    faqs: [
      {
        question: "Which parts of Delhi do you serve?",
        answer:
          "We serve shops, offices and cafés across Delhi, with East, South and Central Delhi the most frequent. Site surveys are usually next day; call us to check timing for your area.",
      },
      {
        question: "Is the price for Delhi the same as Noida?",
        answer:
          "Yes. Our Shop & Café 4-Cam Kit starts at ₹18,999 + GST in Delhi, the same as Noida, Greater Noida and Ghaziabad.",
      },
    ],
    nearby: ["noida", "ghaziabad", "gurgaon", "faridabad"],
    reviewed: false,
  },
  {
    slug: "gurgaon",
    name: "Gurgaon",
    priceDelta: 1000,
    surveyResponse: "Next day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "Gurgaon's offices sit in high-rise towers and business parks such as Cyber City, Udyog Vihar and along Golf Course and Sohna Road. These sites usually need IP cameras on the building network, access control that works with the building's own security, and installation timed around office hours. We offer next-day site surveys across Gurgaon.",
    needs: [
      {
        title: "Offices in high-rise towers",
        text: "IP cameras and NVR on your office network, with installation planned around building rules and work hours.",
      },
      {
        title: "Access control for teams",
        text: "Face or fingerprint access for main doors, server rooms and cabins, linked to attendance reports.",
      },
      {
        title: "Restaurants & cafés",
        text: "Kitchen, POS and seating cameras with mobile view for owners running more than one outlet.",
      },
    ],
    faqs: [
      {
        question: "Why is Gurgaon priced slightly higher?",
        answer:
          "Gurgaon packages are ₹1,000 more than our base NCR price to cover travel from our Noida office. For example, the Shop & Café 4-Cam Kit is ₹19,999–₹25,999 + GST in Gurgaon.",
      },
      {
        question: "Can you install in an office tower with building security rules?",
        answer:
          "Yes. We coordinate with the building management for entry passes, cable routes and work timings, and can schedule installation after office hours or on Saturdays.",
      },
    ],
    nearby: ["delhi", "faridabad"],
    reviewed: false,
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    priceDelta: 500,
    surveyResponse: "Next day",
    amcRange: [2999, 4999],
    repairVisit: 499,
    intro:
      "Faridabad mixes industrial units in its sectors and NIT areas with busy retail markets. Factories need gate, store and shop-floor coverage plus worker attendance, while shops need clear counter footage. We offer next-day site surveys across Faridabad.",
    needs: [
      {
        title: "Factories & manufacturing units",
        text: "Gate, shop-floor and store-room cameras with biometric attendance for shift workers.",
      },
      {
        title: "Retail markets",
        text: "Counter and entrance cameras with night vision and mobile view for owners.",
      },
      {
        title: "Intruder alarms",
        text: "Motion sensors and sirens for godowns and units that stay shut overnight.",
      },
    ],
    faqs: [
      {
        question: "What does CCTV installation cost in Faridabad?",
        answer:
          "Faridabad packages are ₹500 above our base NCR price: the Shop & Café 4-Cam Kit is ₹19,499–₹25,499 + GST and the Office 8-Cam + Biometric Kit is ₹65,499–₹99,500 + GST. Larger factories are quoted after a free site survey.",
      },
      {
        question: "Do you set up worker attendance for factories in Faridabad?",
        answer:
          "Yes. We install fingerprint or face-recognition attendance terminals and set up reports, and can combine them with door access for restricted areas.",
      },
    ],
    nearby: ["delhi", "gurgaon"],
    reviewed: false,
  },
  {
    slug: "agra",
    name: "Agra",
    priceDelta: 3000,
    surveyResponse: "2–3 days",
    travelNote:
      "Our team travels from Noida for Agra jobs, so site surveys and installations are scheduled 2–3 days ahead and packages include a ₹3,000 travel charge.",
    amcRange: [3999, 5999],
    repairVisit: null,
    intro:
      "We serve Agra's hotels, guest houses, showrooms and handicraft and marble shops with scheduled visits from our Noida team. Because we travel for each job, we plan the full camera layout during the site survey so installation is finished in one trip.",
    needs: [
      {
        title: "Hotels & guest houses",
        text: "Reception, corridor, parking and entrance coverage with multi-user mobile access for owners and managers.",
      },
      {
        title: "Showrooms & handicraft shops",
        text: "Clear footage of high-value display counters and entrances, with compact cameras that don't spoil the display.",
      },
      {
        title: "One-trip installation",
        text: "Survey, layout and installation planned together so your system is set up in a single visit.",
      },
    ],
    faqs: [
      {
        question: "Do you install CCTV in Agra?",
        answer:
          "Yes. Our team travels from Noida, so we schedule site surveys and installations 2–3 days ahead. Agra packages include a ₹3,000 travel charge; for example, the Shop & Café 4-Cam Kit is ₹21,999–₹27,999 + GST.",
      },
      {
        question: "Do you offer AMC and repair in Agra?",
        answer:
          "Yes. AMC for a 4-camera system in Agra is ₹3,999–₹5,999 per year + GST. Repair visits are quoted on request because they include travel from Noida.",
      },
    ],
    nearby: [],
    reviewed: false,
  },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}
