import Image from "next/image";
import { Braces, Handshake, Headset } from "lucide-react";

import SectionHeading from "@/src/components/SectionHeading";
import { experiences } from "@/src/data/experience";

const groupIcons = {
  Engineering: Braces,
  "Business & Solutions": Handshake,
  "Operations & Support": Headset,
};

export default function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="section">
      <div className="container">
        <SectionHeading title="Experience" />

        <div className="experience-timeline section-content border-y border-line">
          {experiences.map((experience) => (
            <article key={experience.company} data-scroll-motion="experience" className="experience-entry">
              <p className="experience-period section-label">{experience.period}</p>
              <span className="experience-rail" aria-hidden="true" />

              <div className="experience-content min-w-0">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Image
                    src={experience.logo}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                    className="mt-0.5 size-10 shrink-0 rounded-lg object-contain sm:size-12"
                  />
                  <div>
                    <h3 className="feature-title">
                      {experience.company}
                    </h3>
                    <p className="group-title mt-2">
                      {experience.role}
                    </p>
                    <p className="mt-1.5 text-sm leading-5 text-caption">{experience.location}</p>
                  </div>
                </div>

                <p className="body-copy mt-4 max-w-[640px]">
                  {experience.description}
                </p>

                <div className="experience-responsibilities mt-5 grid gap-x-8 md:grid-cols-2">
                  {experience.groups.map(({ title, details }) => {
                    const Icon = groupIcons[title];

                    return (
                      <div key={title} className="border-t border-line pt-3 pb-4">
                        <h4 className="group-title flex items-center gap-2">
                          <Icon aria-hidden="true" size={17} strokeWidth={1.5} className="shrink-0 text-forest-ink" />
                          {title}
                        </h4>
                        <div className="body-copy-small mt-2 space-y-2">
                          {details.map((detail) => <p key={detail}>{detail}</p>)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <dl className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                  <dt className="section-label">Technologies</dt>
                  <dd className="min-w-0 leading-6 text-copy">
                    {experience.technologies.join(", ")}
                  </dd>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
