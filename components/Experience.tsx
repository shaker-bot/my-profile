"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { calcTenure, experiences, yearsOf, type Experience as Role } from "@/lib/profile";

/*
  One record at a time: the list of roles on the left, the selected
  role on the right. On phones the selected role opens in place.
*/

function RoleDetail({ exp, compact = false }: { exp: Role; compact?: boolean }) {
  const tenure = calcTenure(exp.period);
  return (
    <div>
      {!compact && (
        <>
          <p className="text-[color:var(--muted)]">{exp.badge}</p>
          <h3 className="mt-2 type-display text-[2.75rem] xl:text-[3.5rem]">{exp.company}</h3>
        </>
      )}
      <p className={`${compact ? "" : "mt-4"} text-[1.0625rem]`}>
        {exp.role}
        <span className="text-[color:var(--muted)]">
          {" "}
          · {exp.location} · {exp.period.replace(" - ", " – ")}
          {tenure && ` · ${tenure}`}
        </span>
      </p>

      <ul className="mt-6 border-t border-[color:var(--rule)]">
        {exp.achievements.map((a) => (
          <li key={a} className="py-4 border-b border-[color:var(--rule)] text-pretty leading-relaxed">
            {a}
          </li>
        ))}
      </ul>

      {exp.technologies && (
        <p className="mt-6 text-[0.975rem] text-[color:var(--muted)] leading-relaxed">
          <span className="text-[color:var(--foreground)]">Built with </span>
          {exp.technologies}
        </p>
      )}
    </div>
  );
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = experiences[active];

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % experiences.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + experiences.length) % experiences.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = experiences.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading="Work experience"
          headingId="experience-heading"
          description="Identity, platform engineering, cloud cost and consumer products: the systems, and the teams that ship them."
        />

        <div className="grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-6 items-start">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Roles"
            className="col-span-12 lg:col-span-5 border-t border-[color:var(--rule)]"
          >
            {experiences.map((exp, i) => {
              const selected = i === active;
              const id = `role-${i}`;
              return (
                <div key={exp.company + exp.period} className="border-b border-[color:var(--rule)]">
                  <button
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${id}-tab`}
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className="group relative w-full text-left py-5 pl-5 pr-2 flex items-baseline justify-between gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-5 bottom-5 w-px transition-colors"
                      style={{ background: selected ? "var(--accent)" : "transparent" }}
                    />
                    <span>
                      <span
                        className={`block type-title text-[1.5rem] sm:text-[1.75rem] transition-colors ${
                          selected ? "text-[color:var(--foreground)]" : "text-[color:var(--muted)] group-hover:text-[color:var(--foreground)]"
                        }`}
                      >
                        {exp.company}
                      </span>
                      <span className="block mt-1 text-[0.9375rem] text-[color:var(--muted)]">{exp.role}</span>
                    </span>
                    <span className="shrink-0 text-[0.9375rem] tabular-nums text-[color:var(--muted)]">
                      {yearsOf(exp.period)}
                    </span>
                  </button>

                  {/* Phones: open the record in place */}
                  {selected && (
                    <div className="lg:hidden pl-5 pb-8">
                      <RoleDetail exp={exp} compact />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:block col-span-7 sticky top-28">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                role="tabpanel"
                id={`role-${active}-panel`}
                aria-labelledby={`role-${active}-tab`}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? {} : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                className="glass rounded-[28px] p-8 xl:p-10"
              >
                <RoleDetail exp={current} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
