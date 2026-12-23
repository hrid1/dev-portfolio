import { ArrowUpRight } from "lucide-react";

import ProjectWorkflow from "@/src/components/ProjectWorkflow";
import type { Project } from "@/src/data/projects";

export default function ProjectItem({ project }: { project: Project }) {
  return (
    <article
      id={project.id}
      tabIndex={-1}
      data-scroll-motion="project"
      className="grid items-center gap-5 py-6 sm:gap-7 sm:py-8 md:grid-cols-[minmax(0,0.91fr)_minmax(0,1.09fr)] lg:gap-12 lg:py-10"
    >
      <div className="project-scroll-copy min-w-0">
        <p className="section-label">{project.category}</p>
        <h3 className="feature-title mt-2">{project.title}</h3>
        <p className="body-copy mt-3 max-w-[495px]">{project.description}</p>

        <div className="mt-4 max-w-[495px] border-l-2 border-forest-line pl-3">
          <p className="text-sm font-semibold">My contribution</p>
          <p className="body-copy-small mt-1">{project.contribution}</p>
        </div>

        <dl className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <dt className="section-label">Stack</dt>
          <dd className="text-sm leading-6 text-copy">{project.stack.join(", ")}</dd>
        </dl>

        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} (opens in a new tab)`}
          className="action action-text mt-1"
        >
          View project
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>

      <div className="project-scroll-preview min-w-0">
        <ProjectWorkflow projectName={project.title} preview={project.preview} />
      </div>
    </article>
  );
}
