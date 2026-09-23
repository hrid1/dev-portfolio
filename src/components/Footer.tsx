import { ArrowUp } from "lucide-react";

const footerLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile",
  },
  {
    label: "GitHub",
    href: "https://github.com/your-username",
  },
  {
    label: "Email",
    href: "mailto:your@email.com",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#f5f4ef]">
      <div className="container">
        <div
          className="
            flex
            flex-col
            gap-8
            border-t
            border-black/[0.08]
            py-8
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          {/* Left */}
          <p className="text-xs text-[#92928d]">
            © {new Date().getFullYear()} Aminul Islam Sagor
          </p>

          {/* Center */}
          <p className="text-xs text-[#aaa9a3]">
            Designed &amp; built with care.
          </p>

          {/* Right */}
          <div className="flex flex-wrap items-center gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="
                  text-xs
                  font-medium
                  text-[#777770]
                  transition-colors
                  hover:text-[#111111]
                "
              >
                {link.label}
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              className="
                ml-2
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-black/[0.08]
                text-[#555550]
                transition-all
                hover:bg-[#151515]
                hover:text-white
              "
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}