"use client";

import { motion } from "framer-motion";

/* Outcomes taken from the Capital One platform & developer tools role. */
const outcomes = [
  {
    value: "50%",
    label: "faster resolution of high-risk issues",
    detail: "Just-in-time AWS access, designed and built end to end.",
  },
  {
    value: "40%",
    label: "shorter deployment times",
    detail: "A deployment acceleration feature running on thousands of developer pipelines.",
  },
  {
    value: "50%",
    label: "less manual work for database deploys",
    detail: "Compliant database deployments wired into internal CI/CD.",
  },
  {
    value: "20%",
    label: "fewer user complaints",
    detail: "A redesign of authentication and data access.",
  },
];

export default function Highlights() {
  return (
    <section
      aria-labelledby="highlights-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-6 items-end mb-12 sm:mb-16">
          <h2
            id="highlights-heading"
            className="col-span-12 md:col-span-6 type-title text-[1.75rem] sm:text-[2.25rem] text-balance"
          >
            What the work changed
          </h2>
          <p className="col-span-12 md:col-span-6 text-[color:var(--muted)] md:text-right">
            Measured results from platform and developer tooling at Capital One.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[color:var(--rule)]">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className={`py-10 sm:py-12 border-b border-[color:var(--rule)] ${
                i % 2 === 0 ? "sm:pr-10 sm:border-r" : "sm:pl-10"
              }`}
            >
              <div className="numeral text-[clamp(4.5rem,10vw,7.5rem)] text-[color:var(--foreground)]">
                {o.value}
              </div>
              <div className="mt-4 type-title text-[1.3125rem] sm:text-[1.5rem]">{o.label}</div>
              <p className="mt-2 max-w-sm text-[color:var(--muted)] text-pretty">{o.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
