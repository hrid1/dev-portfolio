export type WorkflowStep = {
  label: string;
  title: string;
  detail: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  stack: string[];
  href: string;
  preview: {
    theme: "light" | "dark";
    label: string;
    steps: [WorkflowStep, ...WorkflowStep[]];
  };
};

export const projects: Project[] = [
  {
    id: "tablerounds",
    title: "TableRounds",
    category: "Healthcare learning & assessment",
    description:
      "A healthcare learning platform with timed assessments, performance analytics, leaderboards, and real-time communication.",
    contribution:
      "Built the exam flow and the interfaces learners use to review and compare results.",
    stack: ["React", "TypeScript", "Socket.IO"],
    href: "https://tablerounds.ai/",
    preview: {
      theme: "light",
      label: "Assessment workflow",
      steps: [
        {
          label: "Timed exams",
          title: "From assessment to submission",
          detail:
            "Developed assessment workflows that let learners answer questions within a timed exam and submit their work.",
        },
        {
          label: "Analytics",
          title: "Reviewing performance",
          detail:
            "Built performance analytics that let learners review how they did after completing an assessment.",
        },
        {
          label: "Leaderboard",
          title: "Comparing results",
          detail:
            "Developed leaderboards for comparing performance and used Socket.IO for real-time communication in the platform.",
        },
      ],
    },
  },
  {
    id: "meghswar-courier",
    title: "MeghSwar Courier",
    category: "Courier & delivery management",
    description:
      "A courier platform for merchant management, parcel booking, shipment tracking, and payment operations.",
    contribution:
      "Built REST APIs and PostgreSQL business logic, implemented role-based access, and helped investigate billing discrepancies.",
    stack: ["REST APIs", "PostgreSQL", "SQL", "Role-based access control"],
    href: "https://meghswarcourier.com/",
    preview: {
      theme: "dark",
      label: "Delivery workflow",
      steps: [
        {
          label: "Booking",
          title: "From merchant to parcel",
          detail:
            "Built backend workflows for merchant management and parcel booking, with role-based access to merchant operations.",
        },
        {
          label: "Tracking",
          title: "Following a shipment",
          detail:
            "Developed tracking features and the REST APIs and PostgreSQL structures that support shipment operations.",
        },
        {
          label: "Payments",
          title: "Checking fees and payouts",
          detail:
            "Supported delivery charges and merchant payments, using SQL to verify transactions and investigate billing discrepancies.",
        },
      ],
    },
  },
];
