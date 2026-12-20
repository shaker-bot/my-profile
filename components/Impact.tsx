"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { outcomes } from "@/lib/profile";
import { EASE } from "./Reveal";

/*
  The page's one big moment: a held stage. The section is four screens
  tall; its inner stage sticks for three of them while the four measured
  outcomes take turns at poster scale — the number counts to its value,
  its sentence rises beside it, and a clay bar fills underneath.
  Phones and reduced motion get the finished list instead.
*/
export default function Impact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [beat, setBeat] = useState(0);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setBeat(Math.min(outcomes.length - 1, Math.max(0, Math.floor(p * outcomes.length))));
  });

  const o = outcomes[beat];

  return (
    <section
      ref={ref}
      aria-labelledby="impact-heading"
      className="relative md:h-[400svh] motion-reduce:md:h-auto"
      style={{ background: "var(--surface)" }}
    >
      {/* Held stage (md and up, motion allowed) */}
      <div className="hidden md:flex motion-reduce:md:hidden sticky top-0 h-[100svh] flex-col justify-center overflow-hidden">
          <div className="wrap">
            <h2 id="impact-heading" className="type-title text-[clamp(1.6rem,2.4vw,2.2rem)]">
              What changed when the work shipped
            </h2>

            <div className="mt-8 grid grid-cols-12 gap-x-8 items-end min-h-[22rem]">
              <div className="col-span-7 relative">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={beat}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="type-display leading-[0.85] text-[color:var(--accent)] text-[clamp(9rem,21vw,19rem)] tabular-nums"
                    aria-hidden="true"
                  >
                    <Counter to={o.value} />
                    <span className="text-[0.45em] align-top ml-2">{o.unit}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="col-span-5 pb-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={beat}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p className="type-title text-[clamp(1.8rem,2.9vw,2.75rem)] text-balance">
                      {o.line}
                    </p>
                    <p className="mt-4 text-[1.05rem] text-[color:var(--muted)]">{o.detail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="relative h-[3px] flex-1 rounded-full bg-[color:var(--rule)] overflow-hidden">
                <motion.div
                  className="absolute inset-0 origin-left rounded-full bg-[color:var(--accent)]"
                  style={{ scaleX: bar }}
                />
              </div>
              <p className="text-[0.98rem] text-[color:var(--muted)] tabular-nums w-16 text-right">
                {beat + 1} of {outcomes.length}
              </p>
            </div>

            {/* Text equivalent for assistive tech */}
            <ul className="sr-only">
              {outcomes.map((x, i) => (
                <li key={i}>
                  {x.value}
                  {x.unit} {x.line}. {x.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

      {/* Finished list: phones, and everyone under reduced motion */}
      <div className="md:hidden motion-reduce:md:block py-20">
        <div className="wrap">
          <h2
            className="type-title text-[clamp(1.6rem,2.4vw,2.2rem)]"
          >
            What changed when the work shipped
          </h2>
          <ul className="mt-10 space-y-12">
            {outcomes.map((x, i) => (
              <li key={i}>
                <p className="type-display text-[color:var(--accent)] text-[clamp(5rem,26vw,9rem)] leading-[0.9]">
                  {x.value}
                  <span className="text-[0.5em] align-top ml-1">{x.unit}</span>
                </p>
                <p className="mt-3 type-title text-[1.6rem] text-balance">{x.line}</p>
                <p className="mt-2 text-[color:var(--muted)]">{x.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Counts up from 0 when it mounts, ~700ms on an ease-out. */
function Counter({ to }: { to: number }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 700);
      setN(Math.round((1 - Math.pow(1 - k, 4)) * to));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}
