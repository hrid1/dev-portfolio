const capabilities = [
  {
    number: "01",
    title: "Mobile Engineering",
    technologies: ["Flutter", "Dart", "Android"],
  },
  {
    number: "02",
    title: "Frontend Engineering",
    technologies: ["React", "Next.js", "TypeScript"],
  },
  {
    number: "03",
    title: "Backend Engineering",
    technologies: ["NestJS", "REST APIs", "Firebase"],
  },
  {
    number: "04",
    title: "Engineering Tools",
    technologies: ["Git", "Docker", "PostgreSQL", "CI/CD"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section border-t border-black/[0.07]"
    >
      <div className="container">
        {/* Section heading */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              03 — Capabilities
            </p>
          </div>

          <div>
            <h2
              className="
                max-w-[650px]
                text-[clamp(2.8rem,5vw,5rem)]
                font-semibold
                leading-[0.95]
                tracking-[-0.05em]
                text-[#111111]
              "
            >
              Tools change.
              <br />
              Fundamentals don&apos;t.
            </h2>

            <p className="mt-7 max-w-[550px] text-base leading-7 text-[#777770]">
              I work across mobile, frontend, backend, and product engineering
              to turn ideas into reliable digital products.
            </p>
          </div>
        </div>

        {/* Capability rows */}
        <div className="mt-20 border-t border-black/[0.08]">
          {capabilities.map((item) => (
            <div
              key={item.number}
              className="
                group
                grid
                border-b border-black/[0.08]
                py-8
                transition-all duration-300
                md:grid-cols-[100px_1fr_1fr]
                md:items-center
                md:py-10
                hover:md:pl-3
              "
            >
              {/* Number */}
              <div className="mb-4 md:mb-0">
                <span className="text-xs font-medium text-[#999991]">
                  {item.number}
                </span>
              </div>

              {/* Title */}
              <div>
                <h3
                  className="
                    text-xl
                    font-semibold
                    tracking-[-0.03em]
                    text-[#171715]
                    transition-transform duration-300
                  "
                >
                  {item.title}
                </h3>
              </div>

              {/* Technologies */}
              <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 md:mt-0 md:justify-end">
                {item.technologies.map((technology, index) => (
                  <span
                    key={technology}
                    className="text-sm text-[#777770]"
                  >
                    {technology}
                    {index < item.technologies.length - 1 && (
                      <span className="ml-2 text-black/20">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}