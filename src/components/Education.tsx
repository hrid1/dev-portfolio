import { GraduationCap } from "lucide-react";

import SectionHeading from "@/src/components/SectionHeading";

export default function Education() {
  return (
    <section id="education" tabIndex={-1} className="section">
      <div className="container">
        <SectionHeading title="Education" />

        <article className="panel section-content grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(220px,0.52fr)]">
          <div className="panel-pad grid content-center items-start gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-5">
            <span className="grid size-11 place-items-center rounded-full bg-surface text-forest-ink">
              <GraduationCap aria-hidden="true" size={22} />
            </span>
            <div>
              <h3 className="feature-title max-w-[620px]">
                B.Sc. in Computer Science and Engineering
              </h3>
              <p className="body-copy mt-2">
                University of Global Village
              </p>
            </div>
          </div>

          <div className="panel-pad surface-dark flex items-center bg-charcoal">
            <dl className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] items-center gap-x-4 md:grid-cols-1 md:gap-y-4">
              <div>
                <dt className="section-label">CGPA</dt>
                <dd className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
                  <span className="feature-title tabular-nums">3.62</span>
                  <span className="text-sm text-on-dark-muted">/ 4.00</span>
                </dd>
              </div>
              <div className="border-l border-inverse-line pl-4 md:border-t md:border-l-0 md:pt-4 md:pl-0">
                <dt className="section-label">Study period</dt>
                <dd className="mt-2 text-base leading-6 font-medium tabular-nums">2021 – 2024</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
