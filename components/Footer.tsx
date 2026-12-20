"use client";

import { Linkedin, Mail, Github } from "lucide-react";

const channels = [
  {
    label: "LinkedIn",
    detail: "/mathewsabhishek",
    href: "https://linkedin.com/in/mathewsabhishek",
    ariaLabel: "LinkedIn profile",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    detail: "/shaker-bot",
    href: "https://github.com/shaker-bot",
    ariaLabel: "GitHub profile",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    detail: "abhishekd.mathews@gmail.com",
    href: "mailto:abhishekd.mathews@gmail.com",
    ariaLabel: "Send email",
    icon: Mail,
    external: false,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-labelledby="footer-heading"
      className="slab relative pt-20 sm:pt-28 pb-8 sm:pb-10 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <p className="mono text-[0.9rem] opacity-60" aria-hidden="true">
          ~/contact $ ls ./channels
        </p>

        <h2
          id="footer-heading"
          className="type-display mt-6 text-[clamp(3rem,10.5vw,9.5rem)]"
        >
          Let&apos;s Connect
          <span className="stop-block" style={{ background: "var(--slab-accent)" }} aria-hidden="true" />
        </h2>

        <div className="mt-12 sm:mt-16 grid grid-cols-12 gap-x-0 lg:gap-x-10 gap-y-10">
          <p className="col-span-12 lg:col-span-4 text-lg leading-relaxed text-pretty opacity-80 max-w-md">
            Drop a line if you&apos;re shipping something interesting, breaking
            something in production, or just want to talk about the future
            of developer tooling.
          </p>

          <ul className="col-span-12 lg:col-span-8 border-2" style={{ borderColor: "var(--slab-fg)" }}>
            {channels.map((channel, i) => {
              const Icon = channel.icon;
              return (
                <li
                  key={channel.label}
                  className={i > 0 ? "border-t-2" : ""}
                  style={{ borderColor: "var(--slab-fg)" }}
                >
                  <a
                    href={channel.href}
                    aria-label={channel.ariaLabel}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 sm:px-7 py-5 sm:py-6 min-h-[44px] transition-colors hover:bg-[color:var(--slab-fg)] hover:text-[color:var(--slab)]"
                  >
                    <span className="flex items-center gap-4">
                      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="type-title text-2xl md:text-3xl leading-none">
                        {channel.label}
                      </span>
                    </span>
                    <span className="mono text-[0.9rem] opacity-80 break-all">
                      {channel.detail}&nbsp;<span className="inline-shift" aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ── Imprint ── */}
        <div className="mt-20 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-t-2" style={{ borderColor: "var(--slab-fg)" }}>
          <p className="mono text-[0.85rem] opacity-70">
            © {year} Abhishek Mathews. All rights reserved.
          </p>
          <p className="mono text-[0.85rem] opacity-60">
            Set in Archivo &amp; IBM Plex Mono. EOF
          </p>
        </div>
      </div>
    </footer>
  );
}
