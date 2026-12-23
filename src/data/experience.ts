import softvenceLogo from "@/src/assets/experience/softvence.png";
import shafacodeLogo from "@/src/assets/experience/shafacode.png";
import { site } from "@/src/data/site";

export const experiences = [
  {
    period: "Jun 2025 – Present",
    role: "Software Developer & Sales Executive",
    company: site.company,
    logo: softvenceLogo,
    location: site.location,
    description:
      "Build and maintain web applications, SaaS products, and business dashboards, working with clients from discovery through delivery and ongoing support.",
    groups: [
      {
        title: "Engineering",
        details: [
          "Turn client requirements into application features and integrate them with REST APIs.",
          "Work with developers, designers, QA, and project managers to validate features and resolve issues.",
        ],
      },
      {
        title: "Business & Solutions",
        details: [
          "Present software solutions, define project scope, and negotiate agreements to help turn inquiries into projects.",
        ],
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "REST APIs"],
  },
  {
    period: "Jan 2026 – Aug 2026",
    role: "Solutions Engineer",
    company: "ShafaCode",
    logo: shafacodeLogo,
    location: "Remote · Project-based",
    description:
      "Developed and supported full-stack features for MeghSwar Courier, a commercial delivery management platform.",
    groups: [
      {
        title: "Engineering",
        details: [
          "Built REST APIs, PostgreSQL structures, and business logic for merchants, parcel booking, and shipment tracking.",
          "Implemented role-based access and supported data validation.",
        ],
      },
      {
        title: "Operations & Support",
        details: [
          "Supported delivery charges and merchant payments.",
          "Used SQL to verify transactions and investigate billing discrepancies for merchants and delivery partners.",
        ],
      },
    ],
    technologies: ["REST APIs", "PostgreSQL", "SQL", "Role-based access control"],
  },
] as const;
