"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  experiences,
  type Experience as ExperienceType,
} from "@/src/data/experience";

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleExperience = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="experience"
      className="section border-t border-black/[0.07]"
    >
      <div className="container">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#92928d]">
              04 — Experience
            </p>
          </div>

          <div>
            <h2 className="max-w-[650px] text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[#111111]">
              Where I&apos;ve worked.
            </h2>

            <p className="mt-7 max-w-[560px] text-base leading-7 text-[#777770]">
              Experience working across software development, mobile products,
              business systems, and real-world engineering environments.
            </p>
          </div>
        </div>

        {/* Experience rows */}
        <div className="mt-20 border-t border-black/[0.08]">
          {experiences.map((experience, index) => (
            <ExperienceItem
              key={`${experience.company}-${experience.period}`}
              experience={experience}
              isOpen={activeIndex === index}
              onToggle={() => toggleExperience(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type ExperienceItemProps = {
  experience: ExperienceType;
  isOpen: boolean;
  onToggle: () => void;
};

function ExperienceItem({
  experience,
  isOpen,
  onToggle,
}: ExperienceItemProps) {
  return (
    <div className="border-b border-black/[0.08]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="
          group
          grid w-full
          gap-5
          py-8
          text-left
          transition-all
          duration-300
          md:grid-cols-[180px_1fr_1fr_48px]
          md:items-center
          md:py-10
        "
      >
        {/* Period */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#92928d]">
          {experience.period}
        </p>

        {/* Role */}
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#171715] md:text-2xl">
            {experience.role}
          </h3>
        </div>

        {/* Company */}
        <div>
          <p className="text-sm font-medium text-[#555550]">
            {experience.company}
          </p>

          {experience.location && (
            <p className="mt-1 text-xs text-[#999991]">
              {experience.location}
            </p>
          )}
        </div>

        {/* Arrow */}
        <div className="hidden justify-end md:flex">
          <span
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-full
              border border-black/[0.08]
              transition-all duration-300
              group-hover:bg-black
              group-hover:text-white
            "
          >
            <ChevronDown
              size={17}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </div>
      </button>

      {/* Expandable content */}
      <div
        className={`grid transition-all duration-500 ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-10 md:ml-[180px]">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
              {/* Description */}
              <div>
                <p className="max-w-[520px] text-[15px] leading-7 text-[#6f6f69]">
                  {experience.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        rounded-full
                        border border-black/[0.08]
                        px-3 py-1.5
                        text-xs
                        text-[#777770]
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999991]">
                  What I worked on
                </p>

                <ul className="space-y-3">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-[#666660]"
                    >
                      <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[#777770]" />

                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}