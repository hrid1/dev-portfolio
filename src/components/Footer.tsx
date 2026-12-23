import { ArrowUp } from "lucide-react";

import { site } from "@/src/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container flex flex-wrap items-center justify-between gap-2 py-5">
        <p className="text-sm text-caption">
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href="#home" className="action action-text">
          Back to top <ArrowUp aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  );
}
