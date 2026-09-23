import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    category: "Engineering",
    title: "Why simple systems are usually better systems",
    description:
      "Thoughts on reducing unnecessary complexity and making software easier to understand, maintain, and extend.",
    date: "Sep 2026",
    href: "#",
  },
  {
    category: "Product",
    title: "Building software around real user problems",
    description:
      "Why understanding the actual problem matters more than adding more features.",
    date: "Aug 2026",
    href: "#",
  },
  {
    category: "Learning",
    title: "What I am learning about scalable architecture",
    description:
      "Notes from going deeper into system design, backend architecture, and maintainable product engineering.",
    date: "Jul 2026",
    href: "#",
  },
];

export default function Writing() {
  return (
    <section
      id="writing"
      className="section bg-[#f5f4ef]"
    >
      <div className="container">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              05 — Notes
            </p>
          </div>

          <div>
            <h2
              className="
                max-w-[720px]
                text-[clamp(2.8rem,5vw,5rem)]
                font-semibold
                leading-[0.95]
                tracking-[-0.05em]
                text-[#111111]
              "
            >
              Things I&apos;m learning
              <br />
              and thinking about.
            </h2>

            <p className="mt-7 max-w-[520px] text-base leading-7 text-[#777770]">
              Short notes about engineering, product development, architecture,
              and things I learn while building software.
            </p>
          </div>
        </div>

        {/* Articles */}
        <div className="mt-20 border-t border-black/[0.08]">
          {articles.map((article, index) => (
            <a
              key={article.title}
              href={article.href}
              className="
                group
                grid gap-6
                border-b border-black/[0.08]
                py-8
                transition-all duration-300
                md:grid-cols-[100px_1fr_180px_50px]
                md:items-center
                md:py-10
                hover:md:pl-3
              "
            >
              {/* Number */}
              <span className="text-xs font-medium text-[#999991]">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Main */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#92928d]">
                  {article.category}
                </p>

                <h3
                  className="
                    mt-3
                    max-w-[600px]
                    text-xl
                    font-semibold
                    leading-[1.2]
                    tracking-[-0.03em]
                    text-[#171715]
                    md:text-2xl
                  "
                >
                  {article.title}
                </h3>

                <p className="mt-3 max-w-[580px] text-sm leading-6 text-[#777770] md:hidden">
                  {article.description}
                </p>
              </div>

              {/* Date */}
              <div className="flex items-center md:justify-end">
                <p className="text-xs text-[#999991]">
                  {article.date}
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden justify-end md:flex">
                <div
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    border border-black/[0.08]
                    transition-all duration-300
                    group-hover:bg-[#151515]
                    group-hover:text-white
                  "
                >
                  <ArrowUpRight
                    size={16}
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                  />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-8 flex justify-end">
          <a
            href="#"
            className="
              group inline-flex items-center gap-2
              text-sm font-medium
              text-[#555550]
              transition-colors
              hover:text-[#111111]
            "
          >
            View all notes

            <ArrowUpRight
              size={15}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>
        </div>
      </div>
    </section>
  );
}