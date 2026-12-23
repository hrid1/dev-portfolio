import ProjectItem from "@/src/components/ProjectItem";
import SectionHeading from "@/src/components/SectionHeading";
import { projects } from "@/src/data/projects";

export default function Projects() {
  return (
    <section id="work" tabIndex={-1} className="section border-y border-line bg-subtle">
      <div className="container">
        <SectionHeading title="Selected work" />

        <div className="section-content divide-y divide-line border-y border-line">
          {projects.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
