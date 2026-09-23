import { ArrowUpRight } from "lucide-react";

const contactLinks = [
  {
    label: "Email me",
    href: "mailto:your@email.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile",
  },
  {
    label: "GitHub",
    href: "https://github.com/your-username",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-black/[0.07] bg-[#f5f4ef]"
    >
      <div className="container py-24 md:py-32 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          {/* Left */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              Have something in mind?
            </p>
          </div>

          {/* Right */}
          <div>
            <h2
              className="
                max-w-[900px]
                text-[clamp(3.3rem,7vw,7.5rem)]
                font-semibold
                leading-[0.9]
                tracking-[-0.06em]
                text-[#111111]
              "
            >
              Let&apos;s build
              <br />
              something useful.
            </h2>

            <p className="mt-8 max-w-[520px] text-base leading-7 text-[#777770]">
              Open to interesting products, collaborations, software
              engineering opportunities, and conversations around building
              useful digital products.
            </p>

            {/* Links */}
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2
                    border-b
                    border-black/20
                    pb-1
                    text-sm
                    font-semibold
                    text-[#20201e]
                    transition-colors
                    hover:border-black
                  "
                >
                  {link.label}

                  <ArrowUpRight
                    size={15}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Email highlight */}
        <div className="mt-24 border-y border-black/[0.08] py-8 md:mt-32 md:py-10">
          <a
            href="mailto:your@email.com"
            className="
              group
              flex
              items-center
              justify-between
              gap-6
            "
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999991]">
                Prefer email?
              </p>

              <p
                className="
                  mt-3
                  text-[clamp(1.4rem,3vw,2.4rem)]
                  font-semibold
                  tracking-[-0.04em]
                  text-[#171715]
                "
              >
                your@email.com
              </p>
            </div>

            <div
              className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-black/[0.08]
                transition-all
                duration-300
                group-hover:bg-[#151515]
                group-hover:text-white
              "
            >
              <ArrowUpRight
                size={18}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}