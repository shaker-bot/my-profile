"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { RESUME_URL } from "./TerminalGate";

const contactRows = [
  {
    label: "email",
    content: (
      <a
        href="mailto:abhishekd.mathews@gmail.com"
        className="link-underline mono text-[0.9rem] break-all hover:text-[color:var(--accent)]"
      >
        abhishekd.mathews@gmail.com
      </a>
    ),
  },
  {
    label: "base",
    content: <span className="mono text-[0.9rem]">McLean, VA</span>,
  },
  {
    label: "social",
    content: (
      <a
        href="https://linkedin.com/in/mathewsabhishek"
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mono text-[0.9rem] hover:text-[color:var(--accent)]"
      >
        LinkedIn ↗
      </a>
    ),
  },
  {
    label: "code",
    content: (
      <a
        href="https://github.com/shaker-bot"
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mono text-[0.9rem] hover:text-[color:var(--accent)]"
      >
        GitHub ↗
      </a>
    ),
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  /* Lines print in, like output: a hard step, no easing. */
  const print = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.01, delay },
        };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 px-5 sm:px-6 md:px-10 scroll-mt-0 border-t-2 border-[color:var(--border)]"
    >
      <div className="mx-auto max-w-7xl">
        <motion.p {...print(0)} className="mono text-[0.9rem] text-[color:var(--muted)]">
          <span className="text-[color:var(--accent)]">$</span> whoami
        </motion.p>

        <motion.h1
          {...print(0.08)}
          id="hero-heading"
          className="type-display mt-5 text-[color:var(--foreground)] text-[clamp(3.1rem,11.6vw,10.5rem)]"
        >
          <span className="block">Abhishek</span>{" "}
          <span className="block">
            Mathews<span className="stop-block" aria-hidden="true" />
          </span>
        </motion.h1>

        <div className="mt-12 sm:mt-16 grid grid-cols-12 gap-x-0 lg:gap-x-10 gap-y-14 items-start">
          {/* Left: role, lede, actions, contact */}
          <div className="col-span-12 lg:col-span-7">
            <motion.div {...print(0.16)} className="flex flex-wrap items-baseline gap-x-3">
              <span aria-hidden="true" className="mono text-base text-[color:var(--accent)]">&gt;</span>
              <h2 className="type-title text-2xl sm:text-3xl text-[color:var(--foreground)]">
                Senior Software Engineer
              </h2>
            </motion.div>

            <motion.p
              {...print(0.22)}
              className="mt-6 text-lg sm:text-xl md:text-[1.4rem] leading-relaxed text-[color:var(--foreground)] max-w-2xl text-pretty"
            >
              A Senior Software Engineer with 8+ years of experience leading the
              design and delivery of high-impact systems — specializing in cloud
              infrastructure, DevOps, and full-stack development that has to
              actually work at scale.
            </motion.p>

            <motion.div {...print(0.28)} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume PDF (opens in a new tab)"
                className="btn group"
              >
                Download Resume
                <span className="inline-shift" aria-hidden="true">↗</span>
              </a>
              <button
                onClick={() =>
                  document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn btn--ghost group"
              >
                View My Work
                <span aria-hidden="true">↓</span>
              </button>
            </motion.div>

            {/* Contact table */}
            <motion.dl
              {...print(0.34)}
              className="mt-14 grid grid-cols-1 sm:grid-cols-2 border-2 border-[color:var(--border)]"
            >
              {contactRows.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-baseline gap-4 px-4 py-3.5 min-w-0 border-[color:var(--border)] ${
                    i > 0 ? "border-t-2" : ""
                  } ${i === 1 ? "sm:border-t-0 sm:border-l-2" : ""} ${
                    i === 3 ? "sm:border-l-2" : ""
                  }`}
                >
                  <dt className="meta w-14 shrink-0">{row.label}</dt>
                  <dd className="min-w-0">{row.content}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right: portrait + numbers */}
          <motion.div
            {...print(0.2)}
            className="col-span-12 lg:col-span-4 lg:col-start-9"
          >
            <div className="max-w-sm mx-auto lg:mx-0 lg:max-w-none">
              <div
                className="relative aspect-[4/5] overflow-hidden border-2 border-[color:var(--border)]"
                style={{ boxShadow: "var(--shadow-hard)" }}
              >
                <Image
                  src="/IMG-1327.jpg"
                  alt="Abhishek Mathews"
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-cover object-right"
                  priority
                />
              </div>

              <dl className="mt-8 grid grid-cols-3 border-2 border-[color:var(--border)]">
                {[
                  { n: "8+", l: "years" },
                  { n: "5", l: "roles" },
                  { n: "2", l: "AWS certs" },
                ].map((s, i) => (
                  <div
                    key={s.l}
                    className={`flex flex-col-reverse px-3 py-3 ${i > 0 ? "border-l-2 border-[color:var(--border)]" : ""}`}
                  >
                    <dt className="meta mt-1.5">{s.l}</dt>
                    <dd className="type-display text-3xl sm:text-4xl">{s.n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
