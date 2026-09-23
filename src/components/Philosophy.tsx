const principles = [
  {
    number: "01",
    title: "Clarity over complexity",
    description:
      "I prefer simple, understandable solutions over unnecessary abstraction.",
  },
  {
    number: "02",
    title: "Build for real users",
    description:
      "Good engineering starts with understanding the actual problem people are trying to solve.",
  },
  {
    number: "03",
    title: "Ship, learn, improve",
    description:
      "Software gets better through real usage, feedback, iteration, and thoughtful refinement.",
  },
];

export default function Philosophy() {
  return (
    <section className="bg-[#151515] text-white">
      <div className="container py-24 md:py-32 lg:py-36">
        {/* Top */}
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              How I Think
            </p>
          </div>

          <div>
            <h2
              className="
                max-w-[900px]
                text-[clamp(2.8rem,5.5vw,5.8rem)]
                font-semibold
                leading-[0.98]
                tracking-[-0.055em]
                text-white
              "
            >
              Good software isn&apos;t just code that works.
              <span className="text-white/35">
                {" "}
                It should make sense to the people using it and the people
                maintaining it.
              </span>
            </h2>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-24 border-t border-white/10 lg:mt-32">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="
                group
                grid
                gap-6
                border-b border-white/10
                py-8
                transition-all duration-300
                md:grid-cols-[100px_1fr_1fr]
                md:items-center
                md:py-10
                hover:md:pl-3
              "
            >
              <span className="text-xs font-medium text-white/30">
                {principle.number}
              </span>

              <h3
                className="
                  text-xl
                  font-semibold
                  tracking-[-0.03em]
                  text-white
                  md:text-2xl
                "
              >
                {principle.title}
              </h3>

              <p className="max-w-[420px] text-sm leading-6 text-white/45 md:justify-self-end">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex justify-end">
          <p className="max-w-[420px] text-sm leading-6 text-white/30">
            Engineering decisions should reduce friction, not introduce more of
            it.
          </p>
        </div>
      </div>
    </section>
  );
}