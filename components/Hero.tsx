"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { person } from "@/lib/profile";
import { EASE } from "./Reveal";
import { useSiteLock } from "./SiteLock";
import Terminal from "./Terminal";

/*
  Opening: the name, one sentence at reading size, and the terminal the
  visitor just used, docked beside the last line and still working.
  Entrance ("rise"): headline 28px, each block after it 20px, 60ms apart,
  started the moment the site unlocks.
*/
export default function Hero() {
  const { unlocked } = useSiteLock();
  const reduce = useReducedMotion();

  const rise = (i: number, y = 20) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: unlocked ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.9, delay: 0.15 + i * 0.06, ease: EASE },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-32 sm:pt-36 md:pt-44 pb-20 md:pb-28"
    >
      <div className="wrap">
        <motion.h1
          id="hero-heading"
          {...rise(0, 28)}
          className="type-display text-[clamp(3.25rem,10.5vw,9.5rem)] text-balance"
        >
          {person.name}
        </motion.h1>

        <div className="mt-10 md:mt-14 grid grid-cols-12 gap-x-8 gap-y-12 items-end">
          <div className="col-span-12 lg:col-span-6">
            <motion.p
              {...rise(1)}
              className="text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.3] max-w-[30ch] text-pretty"
            >
              {person.role} with {person.years} years of experience building cloud
              infrastructure, identity systems and developer tools that have to actually
              work at scale.
            </motion.p>

            <motion.div {...rise(2)} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={person.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download résumé PDF (opens in a new tab)"
                className="btn btn-solid"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download résumé
              </a>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("experience")
                    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
                }
                className="btn btn-quiet"
              >
                See my work <span className="nudge nudge-down" aria-hidden="true">↓</span>
              </button>
            </motion.div>

            <motion.ul
              {...rise(3)}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem] text-[color:var(--muted)]"
            >
              <li>{person.base}</li>
              <li>
                <a href={`mailto:${person.email}`} className="link text-[color:var(--foreground)]">
                  {person.email}
                </a>
              </li>
              <li>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-[color:var(--foreground)]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-[color:var(--foreground)]"
                >
                  GitHub
                </a>
              </li>
            </motion.ul>
          </div>

          <div className="col-span-12 lg:col-span-6 xl:col-span-5 xl:col-start-8">
            {unlocked && <Terminal variant="inline" />}
          </div>
        </div>
      </div>
    </section>
  );
}
