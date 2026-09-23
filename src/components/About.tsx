export default function About() {
  return (
    <section id="about" className="section border-t border-black/[0.07]">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* Left */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              01 — About
            </p>

            <h2 className="mt-6 max-w-[420px] text-[clamp(2.4rem,4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.045em] text-[#111111]">
              I care about the details that make software feel simple.
            </h2>
          </div>

          {/* Right */}
          <div className="lg:pt-10">
            <div className="max-w-[650px] space-y-6 text-[17px] leading-8 text-[#666660]">
              <p>
                I&apos;m a software engineer focused on building reliable
                digital products across web and mobile platforms.
              </p>

              <p>
                I enjoy working across the full product lifecycle — from
                understanding the problem and shaping the user experience to
                implementation, API integration, optimization, and shipping.
              </p>

              <p>
                My goal is simple: build software that solves real problems,
                feels intuitive to use, and remains maintainable as it grows.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-14 grid border-y border-black/[0.08] sm:grid-cols-3">
              <Stat
                value="3+"
                label="Years building software"
              />

              <Stat
                value="10+"
                label="Projects built & contributed"
              />

              <Stat
                value="Web + Mobile"
                label="Primary focus"
                last
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type StatProps = {
  value: string;
  label: string;
  last?: boolean;
};

function Stat({ value, label, last }: StatProps) {
  return (
    <div
      className={`
        py-7
        sm:px-7
        sm:first:pl-0
        ${!last ? "border-b border-black/[0.08] sm:border-b-0 sm:border-r" : ""}
      `}
    >
      <p className="text-xl font-semibold tracking-[-0.03em] text-[#111111]">
        {value}
      </p>

      <p className="mt-2 max-w-[150px] text-sm leading-5 text-[#8b8b84]">
        {label}
      </p>
    </div>
  );
}