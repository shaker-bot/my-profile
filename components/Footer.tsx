"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, Github } from "lucide-react";
import { contacts } from "@/lib/profile";

const channels = [
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/mathewsabhishek",
    href: contacts.linkedin,
    ariaLabel: "LinkedIn profile",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    detail: "github.com/shaker-bot",
    href: contacts.github,
    ariaLabel: "GitHub profile",
    icon: Github,
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="relative pt-20 sm:pt-28 pb-10 px-5 sm:px-6 md:px-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          viewport={{ once: true }}
          className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-12"
        >
          <div className="col-span-12 lg:col-span-7">
            <h2 id="footer-heading" className="type-display text-[3rem] sm:text-[4.5rem] md:text-[5.5rem]">
              Let&apos;s connect
            </h2>
            <p className="mt-6 max-w-md text-[1.125rem] leading-relaxed text-[color:var(--muted)] text-pretty">
              Write if you&apos;re shipping something interesting, untangling an identity or platform
              problem, or want to talk about developer tooling.
            </p>
            <a
              href={`mailto:${contacts.email}`}
              aria-label="Send email"
              className="group mt-10 inline-flex items-center gap-3 type-title text-[1.375rem] sm:text-[2rem] break-all hover:text-[color:var(--accent)] transition-colors"
            >
              <Mail className="h-6 w-6 shrink-0 text-[color:var(--muted)] group-hover:text-[color:var(--accent)]" aria-hidden="true" />
              <span className="link-underline">{contacts.email}</span>
            </a>
          </div>

          <ul className="col-span-12 lg:col-span-5 self-end border-t border-[color:var(--rule)]">
            {channels.map((c) => (
              <li key={c.label} className="border-b border-[color:var(--rule)]">
                <a
                  href={c.href}
                  aria-label={c.ariaLabel}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-center gap-3">
                    <c.icon className="h-5 w-5 text-[color:var(--muted)] group-hover:text-[color:var(--foreground)]" aria-hidden="true" />
                    <span className="type-title text-[1.375rem]">{c.label}</span>
                  </span>
                  <span className="text-[0.9375rem] text-[color:var(--muted)] group-hover:text-[color:var(--foreground)] transition-colors">
                    <span className="hidden sm:inline">{c.detail} </span><span className="inline-shift" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-20 pt-6 border-t border-[color:var(--rule)] flex flex-wrap items-center justify-between gap-3 text-[0.9375rem] text-[color:var(--muted)]">
          <p>© {year} Abhishek Mathews. All rights reserved.</p>
          <p>{contacts.base}</p>
        </div>
      </div>
    </footer>
  );
}
