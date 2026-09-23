export type Experience = {
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
};

export const experiences: Experience[] = [
  {
    period: "2026 — PRESENT",
    role: "Software Engineer",
    company: "Qsoft Precise Assistance",
    location: "Dhaka, Bangladesh",
    description:
      "Working on production software systems, feature development, API integration, maintenance, and improving existing applications.",
    responsibilities: [
      "Develop and maintain production features.",
      "Integrate frontend applications with backend APIs.",
      "Debug and improve existing systems.",
      "Work with existing codebases and development workflows.",
    ],
    technologies: [
      "JavaScript",
      "React",
      "Android",
      "REST API",
      "Git",
    ],
  },
  {
    period: "2025",
    role: "Junior Flutter Developer Intern",
    company: "CraftyCode Tech",
    location: "Bangladesh",
    description:
      "Worked on Flutter application development and gained practical experience building mobile products.",
    responsibilities: [
      "Built Flutter UI and application features.",
      "Worked with reusable components and responsive layouts.",
      "Integrated APIs and managed application state.",
      "Collaborated within an existing development workflow.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "REST API",
      "Git",
    ],
  },
  {
    period: "2024",
    role: "Software / IT Intern",
    company: "Mutual Trust Bank",
    location: "Bangladesh",
    description:
      "Completed an internship while gaining practical exposure to enterprise technology environments and software operations.",
    responsibilities: [
      "Worked within an enterprise IT environment.",
      "Learned operational software workflows.",
      "Collaborated with technical teams.",
      "Documented and supported assigned technical tasks.",
    ],
    technologies: [
      "Enterprise Systems",
      "Networking",
      "IT Operations",
    ],
  },
];