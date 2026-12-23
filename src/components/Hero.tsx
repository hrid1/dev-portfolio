import { ArrowDownRight, Download } from "lucide-react";

import HeroCard from "@/src/components/HeroCard";
import { projects } from "@/src/data/projects";
import { site } from "@/src/data/site";

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} className="border-b border-line pb-10 pt-28 sm:pb-12 md:pt-32 lg:pb-16 lg:pt-36">
      <div className="container grid items-center gap-8 md:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14 xl:gap-[clamp(3.5rem,5.6vw,5rem)]">
        <div className="hero-copy min-w-0">
          <p className="hero-disciplines flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] leading-5 font-semibold tracking-[0.085em] text-forest-ink uppercase">
            <span>Software engineering</span>
            <span>Business analysis</span>
            <span>Solution consulting</span>
          </p>

          <h1 className="mt-4 text-[clamp(3.35rem,8.2vw,7rem)] leading-[0.92] font-semibold tracking-[-0.074em] lg:mt-5">
            {site.name}
          </h1>

          <p className="mt-5 max-w-[550px] text-[clamp(1.6rem,3.05vw,2.65rem)] leading-[1.1] font-medium tracking-[-0.045em] text-balance lg:mt-7">
            I turn business needs into working software.
          </p>

          <p className="body-copy mt-4 max-w-[470px] lg:mt-5 lg:text-lg">
            I help clients scope and deliver web applications, SaaS products,
            and dashboards.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 md:gap-2 lg:mt-8 lg:gap-3">
            <a
              href="#work"
              className="action action-primary"
            >
              Explore my work
              <ArrowDownRight aria-hidden="true" size={16} />
            </a>
            <a
              href="/Hridoy_Shil-Resume.pdf"
              download
              className="action action-outline"
            >
              Download résumé
              <Download aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <HeroCard />
      </div>

      <nav aria-label="Featured projects" className="container section-content grid items-stretch border-y border-line sm:grid-cols-[minmax(130px,0.55fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <p className="section-label flex items-center py-3.5 sm:pr-4">
          Featured work
        </p>
        {projects.map(({ id, title, category }) => (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center justify-between gap-3 border-t border-line py-3.5 hover:text-forest-ink sm:border-t-0 sm:border-l sm:px-4 lg:px-6"
          >
            <span>
              <span className="block text-sm font-semibold underline-offset-4 group-hover:underline">{title}</span>
              <span className="mt-0.5 block text-xs leading-5 text-copy">{category}</span>
            </span>
            <ArrowDownRight aria-hidden="true" size={16} className="shrink-0 text-forest-ink" />
          </a>
        ))}
      </nav>
    </section>
  );
}
