import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/src/data/projects";

type ProjectItemProps = {
  project: Project;
  reversed?: boolean;
};

export default function ProjectItem({
  project,
  reversed = false,
}: ProjectItemProps) {
  return (
    <article
      className="
        grid items-center gap-10
        border-t border-black/[0.08]
        py-14
        md:py-20
        lg:grid-cols-2
        lg:gap-20
      "
    >
      {/* Project Visual */}
      <div className={reversed ? "lg:order-2" : ""}>
        <div
          className="
            group relative
            aspect-[16/11]
            overflow-hidden
            rounded-[22px]
            bg-[#deddd7]
          "
        >
          {/* Placeholder visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/30">
                Selected Work
              </p>

              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black/70 md:text-4xl">
                {project.title}
              </p>
            </div>
          </div>

          {/* Project number */}
          <div className="absolute left-5 top-5">
            <span
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                border border-black/[0.08]
                bg-[#f5f4ef]/70
                text-xs font-semibold
                backdrop-blur-md
              "
            >
              {project.number}
            </span>
          </div>

          {/* Hover layer */}
          <div
            className="
              absolute inset-0
              bg-black/0
              transition-colors duration-500
              group-hover:bg-black/[0.03]
            "
          />

          {/* Decoration */}
          <div
            className="
              absolute -bottom-16 -right-10
              h-44 w-44
              rounded-full
              border border-black/[0.07]
              transition-transform duration-700
              group-hover:scale-110
            "
          />

          <div
            className="
              absolute -bottom-8 -right-2
              h-28 w-28
              rounded-full
              border border-black/[0.06]
            "
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`
          max-w-[520px]
          ${reversed ? "lg:order-1" : ""}
        `}
      >
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-[#999991]">
            {project.number}
          </span>

          <span className="h-px w-8 bg-black/15" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#92928d]">
            {project.category}
          </p>
        </div>

        <h3
          className="
            mt-6
            text-[clamp(2.5rem,4vw,4.5rem)]
            font-semibold
            leading-[0.95]
            tracking-[-0.05em]
            text-[#111111]
          "
        >
          {project.title}
        </h3>

        <p className="mt-6 max-w-[470px] text-base leading-7 text-[#6f6f69]">
          {project.description}
        </p>

        {/* Stack */}
        <div className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <span
              key={technology}
              className="
                rounded-full
                border border-black/[0.08]
                px-3 py-1.5
                text-xs font-medium
                text-[#686862]
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-9 flex items-center gap-6">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="
                group inline-flex items-center gap-2
                text-sm font-semibold
                text-[#191917]
              "
            >
              View project

              <ArrowUpRight
                size={15}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </a>
          ) : (
            <span className="text-sm font-medium text-[#999991]">
              Case study coming soon
            </span>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                group inline-flex items-center gap-2
                text-sm font-medium
                text-[#777770]
                hover:text-[#111111]
              "
            >
              GitHub

              <ArrowUpRight
                size={14}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}