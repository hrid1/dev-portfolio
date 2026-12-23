import { Braces, MessagesSquare, Workflow } from "lucide-react";

import { site } from "@/src/data/site";

const approach = [
  {
    icon: MessagesSquare,
    title: "Understand the workflow",
    description:
      "Talk through what people do today, where the work slows down, and what they need from the software.",
  },
  {
    icon: Workflow,
    title: "Define the project",
    description:
      "Turn those conversations into feature requirements, explain implementation options, and agree on the scope with the client.",
  },
  {
    icon: Braces,
    title: "Build and support it",
    description:
      "Develop features, integrate APIs, and work with design and QA through delivery. Stay involved when users need help.",
  },
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="section">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="section-label">About</p>
            <h2 className="section-title mt-4 max-w-[560px]">
              From the first client call to production.
            </h2>
          </div>

          <div className="body-copy max-w-[560px] space-y-4 lg:pt-8">
            <p>
              At {site.company}, I build production web applications with React,
              Next.js, and TypeScript. I also join client discovery calls,
              present technical options, and help define project scope.
            </p>
            <p>
              I use what I hear from clients to explain technical trade-offs
              and give developers and designers a clear brief.
            </p>
          </div>
        </div>

        <div data-scroll-motion="panel" className="approach-panel panel panel-pad surface-dark section-content">
          <h3 className="card-title">
            How I work
          </h3>
          <ol className="mt-5 grid gap-x-6 gap-y-4 md:grid-cols-3">
            {approach.map(({ icon: Icon, title, description }) => (
              <li key={title} className="border-t border-inverse-line pt-3 sm:pt-4">
                <h4 className="group-title flex items-center gap-2">
                  <Icon aria-hidden="true" size={17} className="shrink-0 text-on-dark-muted" />
                  {title}
                </h4>
                <p className="body-copy-small mt-2">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
