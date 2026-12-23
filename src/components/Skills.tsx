import Image from "next/image";
import { Braces, Handshake, ScanSearch, Wrench } from "lucide-react";

import nextLogo from "@/src/assets/skill-logos/nextjs.png";
import nodeLogo from "@/src/assets/skill-logos/nodejs.png";
import postgresLogo from "@/src/assets/skill-logos/postgresql.png";
import pythonLogo from "@/src/assets/skill-logos/python.png";
import reactLogo from "@/src/assets/skill-logos/react.png";
import typescriptLogo from "@/src/assets/skill-logos/typescript.png";
import SectionHeading from "@/src/components/SectionHeading";

const coreStack = [
  { name: "React", logo: reactLogo },
  { name: "Next.js", logo: nextLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "Python", logo: pythonLogo },
  { name: "PostgreSQL", logo: postgresLogo },
];

const engineeringSkills = [
  {
    title: "Frontend development",
    skills: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    skills: ["Express", "NestJS", "FastAPI", "REST APIs"],
  },
  {
    title: "Data & access",
    skills: ["SQL", "MongoDB", "Firebase", "Supabase", "Role-based access control"],
  },
];

const businessAnalysis = [
  "Requirements gathering",
  "Workflow analysis",
  "Solution scoping",
  "Technical documentation",
];

const solutionConsulting = [
  "Client discovery",
  "Solution presentations",
  "Negotiation",
  "Business development",
  "Post-sale support",
];

const deliveryTools = ["Git", "GitHub", "Postman", "Figma", "ClickUp", "Notion", "Agile / Scrum"];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="section border-y border-line bg-subtle">
      <div className="container">
        <SectionHeading title="Expertise" />

        <div className="section-content grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <article
            data-scroll-motion="skill"
            className="skills-card skills-engineering panel panel-pad surface-dark flex min-w-0 flex-col md:col-span-2 lg:col-span-7 lg:row-span-2"
          >
            <div className="flex items-start justify-between gap-5">
              <div className="min-w-0">
                <h3 className="feature-title">
                  Software engineering
                </h3>
                <p className="body-copy-small mt-3 max-w-[420px]">
                  Full-stack web development across user interfaces, APIs, databases, and access control.
                </p>
              </div>
              <Braces aria-hidden="true" size={23} strokeWidth={1.5} className="hidden shrink-0 text-on-dark-muted sm:block" />
            </div>

            <div className="mt-6 flex-1 border-t border-inverse-line pt-4 sm:pt-5">
              <h4 className="section-label">Core stack</h4>
              <ul className="mt-4 grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6" aria-label="Core technical stack">
                {coreStack.map(({ name, logo }) => (
                  <li key={name} className="skills-logo flex min-w-0 flex-col items-center gap-2 text-center">
                    <span className="skills-logo-tile grid size-11 place-items-center rounded-inset bg-paper sm:size-12">
                      <Image src={logo} alt="" width={26} height={26} unoptimized className="size-[26px]" />
                    </span>
                    <span className="text-xs leading-5 font-medium">{name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 grid gap-4 border-t border-inverse-line pt-5 sm:grid-cols-3 sm:gap-5">
              {engineeringSkills.map(({ title, skills }) => (
                <div key={title}>
                  <dt className="text-sm font-semibold">{title}</dt>
                  <dd className="mt-1.5 text-sm leading-6 text-on-dark-muted">{skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article
            data-scroll-motion="skill"
            className="skills-card panel panel-pad min-w-0 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="card-title">
                Business analysis
              </h3>
              <ScanSearch aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0 text-forest-ink" />
            </div>
            <ul className="skills-text-list mt-4 grid min-[380px]:grid-cols-2 min-[380px]:gap-x-5">
              {businessAnalysis.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>

          <article
            data-scroll-motion="skill"
            className="skills-card skills-consulting panel panel-pad surface-dark min-w-0 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="card-title">
                Solution consulting
              </h3>
              <Handshake aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0 text-on-dark-muted" />
            </div>
            <p className="body-copy-small mt-2">
              Technical sales and client support.
            </p>
            <ul className="skills-text-list mt-4 grid min-[380px]:grid-cols-2 min-[380px]:gap-x-5">
              {solutionConsulting.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>

          <article
            data-scroll-motion="skill"
            className="skills-card skills-delivery panel grid min-w-0 items-center gap-3 px-5 py-4 sm:gap-5 sm:px-6 md:col-span-2 lg:col-span-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]"
          >
            <div className="flex items-center gap-3">
              <Wrench aria-hidden="true" size={18} strokeWidth={1.5} className="shrink-0 text-earth-ink" />
              <h3 className="group-title">Delivery tools</h3>
            </div>
            <ul className="skills-delivery-list flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-6 text-earth-ink sm:gap-x-4">
              {deliveryTools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
