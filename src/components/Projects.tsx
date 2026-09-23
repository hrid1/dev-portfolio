import ProjectItem from "@/src/components/ProjectItem";
import { projects } from "@/src/data/projects";

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        {/* Heading */}
        <div className="mb-16 md:mb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
            02 — Selected Work
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <h2
              className="
                text-[clamp(2.8rem,5vw,5rem)]
                font-semibold
                leading-[0.95]
                tracking-[-0.05em]
                text-[#111111]
              "
            >
              Things I&apos;ve built.
            </h2>

            <div className="flex items-end lg:justify-end">
              <p className="max-w-[420px] text-base leading-7 text-[#777770]">
                A selection of products and systems I&apos;ve worked on across
                mobile, web, business software, and product development.
              </p>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div>
          {projects.map((project, index) => (
            <ProjectItem
              key={project.title}
              project={project}
              reversed={index % 2 !== 0}
            />
          ))}
        </div>

        <div className="border-t border-black/[0.08]" />
      </div>
    </section>
  );
}