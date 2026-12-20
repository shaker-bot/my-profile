"use client";

import { useEffect, useRef, useState } from "react";
import { experiences, prettyPeriod, tenure } from "@/lib/profile";
import Reveal from "./Reveal";

/*
  One complete run in reading order. The clay rail on the left fills as
  you read, and each role's node lights when the rail reaches it.
*/
function useRail(ref: React.RefObject<HTMLOListElement | null>, count: number) {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      const passed = Math.min(Math.max(window.innerHeight * 0.6 - rect.top, 0), rect.height);
      el.style.setProperty("--rail", String(passed / rect.height));
      const nodes = el.querySelectorAll<HTMLElement>("[data-node]");
      let n = 0;
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight * 0.6) n++;
      });
      setLit(n);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, count]);
  return lit;
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const lit = useRail(listRef, experiences.length);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 md:py-28 scroll-mt-20"
    >
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-8 gap-y-6 mb-14 md:mb-20 items-end">
          <Reveal className="col-span-12 md:col-span-7">
            <h2
              id="experience-heading"
              className="type-display text-[clamp(2.5rem,5.5vw,4.75rem)]"
            >
              Work experience
            </h2>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-5" delay={0.06}>
            <p className="text-[1.1rem] text-[color:var(--muted)] max-w-[36ch] md:ml-auto text-pretty">
              Identity, platform engineering, cloud cost and consumer products: the systems,
              and the teams that ship them.
            </p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative md:pl-10 space-y-16 md:space-y-24">
          <span className="rail hidden md:block" aria-hidden="true">
            <span className="rail-fill" />
          </span>

          {experiences.map((r, i) => {
            const current = r.period.toLowerCase().endsWith("present");
            return (
              <li key={i} className="relative">
                <span
                  data-node
                  data-lit={i < lit ? "true" : "false"}
                  className="rail-node hidden md:block"
                  style={{ left: "calc(-2.5rem - 5px)" }}
                  aria-hidden="true"
                />
                <Reveal className="grid grid-cols-12 gap-x-8 gap-y-4">
                  <div className="col-span-12 lg:col-span-3 text-[0.98rem] text-[color:var(--muted)] lg:pt-2">
                    <p className="text-[color:var(--foreground)] font-medium">
                      {prettyPeriod(r.period)}
                    </p>
                    <p>
                      {tenure(r.period)}
                      {tenure(r.period) && " · "}
                      {r.location}
                    </p>
                    {current && (
                      <p className="mt-2 inline-flex items-center gap-2 text-[color:var(--moss)] font-medium">
                        <span className="live-dot" aria-hidden="true" />
                        Current role
                      </p>
                    )}
                  </div>

                  <div className="col-span-12 lg:col-span-9">
                    <h3 className="type-title text-[clamp(1.9rem,3.4vw,2.9rem)]">
                      {r.company}
                    </h3>
                    <p className="mt-1 text-[1.08rem] text-[color:var(--accent)] font-medium">
                      {r.role} · {r.focus}
                    </p>
                    <ul className="mt-6 space-y-3 max-w-[62ch]">
                      {r.achievements.map((a, j) => (
                        <li
                          key={j}
                          className="relative pl-5 leading-relaxed text-pretty before:absolute before:left-0 before:top-[0.7em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-[color:var(--rule)]"
                        >
                          {a}
                        </li>
                      ))}
                    </ul>
                    {r.technologies && (
                      <p className="mt-6 text-[0.95rem] text-[color:var(--muted)] max-w-[62ch]">
                        <span className="text-[color:var(--foreground)] font-medium">
                          Technologies used:{" "}
                        </span>
                        {r.technologies.split(",").map((t) => t.trim()).join(", ")}
                      </p>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
