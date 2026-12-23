import { ArrowUpRight } from "lucide-react";

import ContactForm from "@/src/components/ContactForm";
import CopyText from "@/src/components/CopyText";
import { site } from "@/src/data/site";

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="section surface-dark bg-charcoal">
      <div className="container grid items-start gap-7 md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12 xl:gap-16">
        <div className="contact-details min-w-0">
          <h2 className="section-title max-w-[490px]">Get in touch</h2>
          <p className="body-copy mt-4 max-w-[375px]">
            Reach out about a software project, a collaboration, or a role that combines engineering and client work.
          </p>

          <div className="mt-6 border-t border-inverse-line pt-3 sm:mt-7 sm:pt-4">
            <a
              href={`mailto:${site.email}`}
              className="action action-text text-base"
            >
              <span className="min-w-0 text-left break-words">{site.email}</span>
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
            </a>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
              <CopyText
                value={site.email}
                label="Copy email"
                fallback="Couldn’t copy automatically. You can select and copy the email address above."
                onDark
              />
              {site.socials.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="action action-text"
                >
                  {label} <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
