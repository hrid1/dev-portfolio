import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-32"
    >
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* LEFT SIDE */}
          <div className="max-w-[680px]">
            {/* Eyebrow */}
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b8b84]">
              Software Engineer · Product Builder
            </p>

            {/* Main heading */}
            <h1
              className="
                max-w-[660px]
                text-[clamp(3rem,6vw,5.8rem)]
                font-semibold
                leading-[0.96]
                tracking-[-0.055em]
                text-[#111111]
              "
            >
              I build digital products that feel simple.
            </h1>

            {/* Description */}
            <p
              className="
                mt-8
                max-w-[580px]
                text-base
                leading-7
                text-[#6f6f69]
                md:text-lg
                md:leading-8
              "
            >
              I&apos;m a software engineer focused on building reliable web
              and mobile products with thoughtful user experiences and
              practical engineering.
            </p>

            {/* Information row */}
            <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-black/[0.08] pt-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999991]">
                  Focus
                </p>

                <p className="mt-2 text-sm font-medium text-[#20201e]">
                  Web &amp; Mobile Engineering
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999991]">
                  Currently
                </p>

                <p className="mt-2 text-sm font-medium text-[#20201e]">
                  Building digital products
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="
                  group
                  inline-flex items-center gap-3
                  rounded-full
                  bg-[#151515]
                  px-6 py-3.5
                  text-sm font-medium
                  text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#2a2a2a]
                "
              >
                Explore my work

                <ArrowDownRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                className="
                  group
                  inline-flex items-center gap-2
                  px-3 py-3
                  text-sm font-medium
                  text-[#333330]
                "
              >
                Let&apos;s talk

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative mx-auto w-full max-w-[470px] lg:mx-0 lg:ml-auto">

            {/* Image container */}
            <div
              className="
                relative
                aspect-[4/5]
                overflow-hidden
                rounded-[24px]
                bg-[#343432]
              "
            >
              {/*
                Later replace this placeholder with your portrait:

                <Image
                  src="/images/profile.webp"
                  alt="Aminul Islam Sagor"
                  fill
                  priority
                  className="object-cover"
                />
              */}

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/20 text-xl font-medium text-white">
                    AS
                  </div>

                  <p className="mt-4 text-xs text-white/50">
                    Add your portrait here
                  </p>
                </div>
              </div>

              {/* subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

              {/* Floating status */}
              <div
                className="
                  absolute
                  bottom-5 left-5 right-5
                  flex items-center justify-between
                  rounded-2xl
                  border border-white/10
                  bg-black/20
                  px-4 py-3
                  backdrop-blur-md
                "
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                    Based in
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    Bangladesh
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-30" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>

                  <span className="text-xs text-white/70">
                    Available
                  </span>
                </div>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute -right-5 -top-5 -z-10 h-24 w-24 rounded-full border border-black/[0.06]" />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-20 flex items-center justify-between border-t border-black/[0.07] py-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999991]">
            Scroll to explore
          </p>

          <ArrowDownRight
            size={16}
            strokeWidth={1.5}
            className="text-[#888881]"
          />
        </div>
      </div>
    </section>
  );
}