import { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "cctv-surveillance",
    name: "CCTV Surveillance",
    description: "Professional HD and IP camera systems for complete property monitoring",
    icon: "Camera",
  },
  {
    slug: "biometric-access",
    name: "Biometric & Access Control",
    description: "Fingerprint and face recognition systems for secure access management",
    icon: "Fingerprint",
  },
  {
    slug: "video-door-phones",
    name: "Video Door Phones",
    description: "Video intercom systems for safe visitor identification",
    icon: "Video",
  },
  {
    slug: "alarm-intruder",
    name: "Intruder Alarms",
    description: "Motion detection and burglar alarm systems for intrusion prevention",
    icon: "AlertTriangle",
  },
  {
    slug: "intercom-epabx",
    name: "Intercom & EPABX",
    description: "Internal communication systems for offices and apartments",
    icon: "Headphones",
  },
  {
    slug: "amc-repair",
    name: "AMC & Camera/DVR Repair",
    description: "Annual maintenance contracts and repair for existing CCTV cameras, DVRs and NVRs of most brands",
    icon: "Wrench",
  },
  {
    slug: "cabling-networking",
    name: "Cabling & Networking",
    description: "Professional structured cabling and electrical wiring solutions",
    icon: "Wifi",
  },
];

/** The 6 core capabilities shown on the homepage. */
export const coreServiceSlugs = [
  "cctv-surveillance",
  "biometric-access",
  "video-door-phones",
  "alarm-intruder",
  "intercom-epabx",
  "amc-repair",
] as const;
