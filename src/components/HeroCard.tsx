"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, MapPin } from "lucide-react";

import portrait from "@/src/assets/hridoy-shil.jpg";
import portraitCutout from "@/src/assets/hridoy-shil-cutout.png";
import { site } from "@/src/data/site";

const { props: { src: portraitMask } } = getImageProps({
  src: portraitCutout,
  alt: "",
  width: 360,
  height: 360,
});

export default function HeroCard() {
  const card = useRef<HTMLDivElement>(null);
  const [orbitInView, setOrbitInView] = useState(false);

  useEffect(() => {
    if (!card.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.35) {
        setOrbitInView(true);
      } else if (!entry.isIntersecting) {
        setOrbitInView(false);
      }
    }, { threshold: [0, 0.35] });

    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={card}
      data-orbit-visible={orbitInView ? "" : undefined}
      className="hero-card surface-dark relative isolate flex min-h-[335px] w-full min-w-0 flex-col justify-between overflow-hidden rounded-panel border p-5 sm:aspect-[1.6] sm:min-h-[398px] sm:p-6 md:aspect-[0.92] md:min-h-[350px] lg:aspect-[1.08] lg:min-h-[380px] lg:p-7"
    >
      <p className="relative z-10 inline-flex items-center gap-2 self-start text-xs font-medium text-on-dark-muted">
        <MapPin aria-hidden="true" size={14} />
        {site.location}
      </p>

      <div className="hero-portrait-stage absolute inset-0 grid place-items-center pb-6">
        <div aria-hidden="true" className="hero-orbit" />
        <div className="hero-portrait relative z-10 aspect-square">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            fill
            loading="eager"
            sizes="(max-width: 639px) 208px, (max-width: 767px) 252px, (max-width: 1023px) 29vw, (max-width: 1279px) 20vw, 300px"
            className="hero-portrait-photo object-cover grayscale"
            style={{ maskImage: `url("${portraitMask}")` }}
          />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-inverse-line pt-4">
        <div>
          <p className="section-label">Currently at</p>
          <p className="mt-1 text-sm font-semibold sm:text-base">{site.company}</p>
        </div>
        <a
          href="#experience"
          aria-label={`Work experience at ${site.company}`}
          className="action action-inverse action-icon"
        >
          <ArrowDownRight aria-hidden="true" size={17} />
        </a>
      </div>
    </div>
  );
}
