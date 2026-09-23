"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-5">
      <div
        className="
          mx-auto flex max-w-[1180px]
          items-center justify-between
          rounded-2xl
          border border-black/[0.07]
          bg-[#f5f4ef]/90
          px-5 py-3
          shadow-[0_8px_30px_rgba(0,0,0,0.04)]
          backdrop-blur-xl
          md:px-6
        "
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label="Go to homepage"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#151515] text-xs font-semibold text-white">
            AS
          </div>

          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-[-0.02em]">
              Aminul Islam Sagor
            </p>

            <p className="hidden text-[11px] text-[#85857f] sm:block">
              Software Engineer
            </p>
          </div>
        </a>

        {/* Desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
                relative rounded-full
                px-4 py-2
                text-sm font-medium
                text-[#666660]
                transition-all duration-300
                hover:bg-black/[0.04]
                hover:text-[#111111]
              "
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="
              ml-2 flex items-center gap-2
              rounded-full
              bg-[#151515]
              px-5 py-2.5
              text-sm font-medium
              text-white
              transition-all duration-300
              hover:-translate-y-[1px]
              hover:bg-[#2a2a2a]
            "
          >
            Let&apos;s talk

            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
            />
          </a>
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="
            flex h-10 w-10
            items-center justify-center
            rounded-full
            border border-black/[0.08]
            md:hidden
          "
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="
            mx-auto mt-2 max-w-[1180px]
            rounded-2xl
            border border-black/[0.07]
            bg-[#f5f4ef]/95
            p-3
            shadow-[0_15px_40px_rgba(0,0,0,0.08)]
            backdrop-blur-xl
            md:hidden
          "
        >
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="
                  rounded-xl
                  px-4 py-3
                  text-sm font-medium
                  text-[#555550]
                  transition-colors
                  hover:bg-black/[0.04]
                  hover:text-black
                "
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="
                mt-2 flex items-center
                justify-between rounded-xl
                bg-[#151515]
                px-4 py-3
                text-sm font-medium
                text-white
              "
            >
              Let&apos;s talk
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}