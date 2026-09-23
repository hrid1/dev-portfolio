import { ArrowUpRight } from "lucide-react";

const currentItems = [
  {
    number: "01",
    label: "Building",
    title: "Products that solve practical problems",
    description:
      "Working on web and mobile products with a focus on usability, reliability, and maintainable engineering.",
  },
  {
    number: "02",
    label: "Learning",
    title: "System design & scalable architecture",
    description:
      "Going deeper into architecture, backend systems, performance, and designing software that scales cleanly.",
  },
  {
    number: "03",
    label: "Exploring",
    title: "AI-assisted software engineering",
    description:
      "Exploring how AI can improve development workflows, product experiences, and engineering productivity.",
  },
];

export default function Currently() {
  return (
    <section className="section border-t border-black/[0.07]">
      <div className="container">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              Currently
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
              What has my
              <br />
              attention right now.
            </h2>
          </div>
        </div>

        {/* Items */}
        <div className="mt-20 grid border-y border-black/[0.08] lg:grid-cols-3">
          {currentItems.map((item, index) => (
            <div
              key={item.number}
              className={`
                group relative
                min-h-[320px]
                px-0 py-8
                transition-colors duration-300
                lg:px-8 lg:py-10
                ${index !== 0 ? "border-t border-black/[0.08] lg:border-l lg:border-t-0" : ""}
              `}
            >
              {/* Number */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#999991]">
                  {item.number}
                </span>

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="
                    text-[#999991]
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    group-hover:text-[#111111]
                  "
                />
              </div>

              {/* Content */}
              <div className="mt-16">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#92928d]">
                  {item.label}
                </p>

                <h3
                  className="
                    mt-4
                    max-w-[300px]
                    text-2xl
                    font-semibold
                    leading-[1.1]
                    tracking-[-0.035em]
                    text-[#171715]
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-5 max-w-[310px] text-sm leading-6 text-[#777770]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}