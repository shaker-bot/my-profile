"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import { RESUME_URL, contacts } from "@/lib/profile";
import { useGate } from "./SiteGate";

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const gate = useGate();
  // Hold the entrance until the terminal has been dismissed.
  const shown = !gate || !gate.locked;

  const rise = (delay: number, y = 22) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.9, delay: shown ? delay : 0, ease: EASE },
        };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-32 sm:pt-36 md:pt-44 pb-20 sm:pb-28 px-5 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-14 items-end">
        <div className="col-span-12 lg:col-span-7">
          <motion.p {...rise(0.05, 10)} className="flex items-center gap-2.5 text-[0.975rem] text-[color:var(--muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--online)]" aria-hidden="true" />
            Senior Software Engineer at Alarm.com
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            id="hero-heading"
            className="mt-6 type-display text-[clamp(3.6rem,11vw,8.75rem)]"
          >
            Abhishek
            <br />
            <span className="text-[color:var(--muted)]">Mathews</span>
          </motion.h1>

          <motion.p
            {...rise(0.24)}
            className="mt-8 max-w-[34rem] text-[1.1875rem] sm:text-[1.3125rem] leading-relaxed text-pretty"
          >
            I bring 8+ years of experience building cloud infrastructure, identity systems and
            developer tools that hold up at scale, mostly on AWS with Python and TypeScript.
          </motion.p>

          <motion.div {...rise(0.34)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume PDF (opens in a new tab)"
              className="btn btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume
            </a>
            <button
              onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
              className="btn btn-ghost"
            >
              View my work
              <span aria-hidden="true">↓</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          {...rise(0.2, 30)}
          className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-8"
        >
          <figure className="relative">
            {/* Soft light behind the portrait, taken from the page light */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 sm:-inset-12 -z-10 opacity-80 blur-2xl"
              style={{
                background:
                  "radial-gradient(60% 50% at 30% 20%, rgba(116,146,186,0.28), transparent 70%), radial-gradient(50% 45% at 80% 85%, rgba(217,170,112,0.16), transparent 70%)",
              }}
            />
            <div className="glass portrait-frame relative aspect-[4/5] overflow-hidden rounded-[28px] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <Image
                  src="/portrait.webp"
                  alt="Abhishek Mathews"
                  fill
                  sizes="(max-width: 1024px) 70vw, 34vw"
                  className="portrait-img object-cover object-right"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 55%, rgba(10,11,14,0.55))" }}
                />
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.9375rem] text-[color:var(--muted)]">
              <span>{contacts.base}</span>
              <span className="flex gap-5">
                <a href={`mailto:${contacts.email}`} className="link-underline hover:text-[color:var(--foreground)]">
                  Email
                </a>
                <a href={contacts.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-[color:var(--foreground)]">
                  LinkedIn
                </a>
                <a href={contacts.github} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-[color:var(--foreground)]">
                  GitHub
                </a>
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
