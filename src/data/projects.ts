import { Project } from "@/types";

/**
 * Real completed installations, shown on the homepage and city pages.
 * Add only genuine jobs and set `verified: true`. While no entry is verified, the
 * "Recent installations" section and its nav link stay hidden.
 *
 * Example shape (do not mark verified unless it is a real job):
 * {
 *   title: "Café CCTV upgrade",
 *   city: "noida",
 *   locality: "Sector 18",
 *   propertyType: "Café / Restaurant",
 *   cameras: 6,
 *   system: "6 × 2.4MP dome + 8-ch DVR, mobile view",
 *   turnaround: "1 day",
 *   image: "/images/projects/noida-sector-18-cafe.jpg",
 *   verified: false,
 * },
 */
export const projects: Project[] = [];

export const verifiedProjects = projects.filter((p) => p.verified);
