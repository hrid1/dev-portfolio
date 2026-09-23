export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  href?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Ambufast",
    category: "Mobile Product",
    description:
      "A mobile platform designed around ambulance booking, emergency transportation, support requests, and related healthcare mobility services.",
    stack: ["Flutter", "Dart", "GetX", "REST API"],
  },
  {
    number: "02",
    title: "Hotel ERP",
    category: "Enterprise Platform",
    description:
      "A hotel operations platform for managing bookings, guests, rooms, payments, services, and day-to-day administrative workflows.",
    stack: ["React", "JavaScript", "REST API", "ERP"],
  },
  {
    number: "03",
    title: "Shafa Code",
    category: "Company Website",
    description:
      "A clean software company website focused on presenting services, products, engineering capability, portfolio work, and client communication.",
    stack: ["React", "Next.js", "TypeScript", "Vercel"],
  },
  {
    number: "04",
    title: "Tri Gardening",
    category: "Commerce Product",
    description:
      "A gardening-focused digital commerce experience designed to make discovering and purchasing plants and related products simple.",
    stack: ["Next.js", "Firebase", "UI/UX", "E-commerce"],
  },
];