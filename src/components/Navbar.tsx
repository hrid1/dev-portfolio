"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { site } from "@/src/data/site";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#skills" },
];

const contactItem = { label: "Contact", href: "#contact" };
const mobileItems = [...navItems, contactItem];
const sectionIds = [...navItems.map(({ href }) => href.slice(1)), "education", "contact"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);
    let frame: number | undefined;

    function updateSection() {
      frame = undefined;
      const marker = Math.min(180, window.innerHeight / 3);
      const scrollPosition = window.scrollY;
      let currentSection = "#home";

      for (const section of sections) {
        if (section.getBoundingClientRect().top > marker) break;
        currentSection = `#${section.id}`;
      }

      if (scrollPosition + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        currentSection = contactItem.href;
      }

      setActiveSection(currentSection);
      setScrolled(scrollPosition > 12);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(updateSection);
    }

    function handleResize() {
      if (window.innerWidth >= 768) setMobileOpen(false);
      scheduleUpdate();
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("hashchange", scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className="site-navbar sticky top-0 z-50"
      data-scrolled={scrolled ? "" : undefined}
      onBlur={(event) => {
        if (mobileOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container grid h-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="navbar-monogram col-start-1 row-start-1 inline-flex min-h-11 min-w-11 items-center justify-self-start pr-1 text-[2.3rem] leading-none font-semibold tracking-[-0.09em] md:text-[2.5rem]"
          aria-label={`${site.name}, home`}
        >
          <span aria-hidden="true">h<span className="navbar-monogram-dot">.</span></span>
        </a>

        <nav aria-label="Main navigation" className="col-start-2 row-start-1 hidden items-center gap-1 md:flex lg:gap-3">
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={activeSection === href ? "location" : undefined}
              className="nav-section inline-flex min-h-11 items-center px-2.5 py-2 text-sm font-medium lg:px-3"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={contactItem.href}
          aria-current={activeSection === contactItem.href ? "location" : undefined}
          className="navbar-contact col-start-3 row-start-1 hidden min-h-11 items-center justify-self-end gap-2 rounded-full bg-ink-black px-4 text-sm font-semibold text-on-dark hover:bg-charcoal md:inline-flex lg:px-5"
        >
          <span>{contactItem.label}</span>
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="col-start-3 row-start-1 grid size-11 cursor-pointer place-items-center justify-self-end rounded-full transition-colors hover:bg-black/5 md:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" size={22} strokeWidth={1.5} /> : <Menu aria-hidden="true" size={22} strokeWidth={1.5} />}
        </button>
      </div>

      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!mobileOpen} className="navbar-mobile absolute inset-x-0 top-full max-h-[calc(100dvh_-_var(--navbar-height))] overflow-y-auto bg-canvas md:hidden">
        <div className="container pb-5">
          {mobileItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={activeSection === href ? "location" : undefined}
              onClick={() => setMobileOpen(false)}
              className="nav-section flex min-h-12 items-center py-2 pr-7 text-base font-medium"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
