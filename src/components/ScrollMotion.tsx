"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll("[data-scroll-motion]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.08) {
          entry.target.setAttribute("data-motion-visible", "");
        } else if (!entry.isIntersecting) {
          entry.target.removeAttribute("data-motion-visible");
        }
      }
    }, { threshold: [0, 0.08] });

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-motion-visible"));
    };
  }, []);

  return null;
}
