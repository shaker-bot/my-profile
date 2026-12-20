"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";
import Reveal from "./Reveal";

/*
  The portrait, large, with a corner for words. The words say what the
  work is about, drawn only from the roles below.
*/
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28 scroll-mt-20">
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-10 items-end">
        <motion.figure
          className="col-span-12 md:col-span-6 lg:col-span-5"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[color:var(--surface-2)]">
            <Image
              src="/IMG-1327.jpg"
              alt="Abhishek Mathews outdoors on granite rocks, a pine tree and sky behind him"
              fill
              sizes="(max-width: 768px) 92vw, 40vw"
              className="object-cover object-[60%_50%]"
            />
          </div>
          <figcaption className="mt-3 text-[0.92rem] text-[color:var(--muted)]">
            Portrait, 2024.
          </figcaption>
        </motion.figure>

        <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7 md:pb-10">
          <Reveal>
            <h2
              id="about-heading"
              className="type-display text-[clamp(2.25rem,4.6vw,4rem)] text-balance"
            >
              Most of my work sits where infrastructure meets access.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 text-[1.15rem] leading-relaxed max-w-[38ch] text-pretty">
              Who gets into what, how fast, and how safely. Today that means platform IAM at
              Alarm.com. Before that, developer tooling, deployment pipelines and cloud cost at
              Capital One, a customer portal at Extend, and cloud consulting at Cloudreach.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-[1.05rem] text-[color:var(--muted)]">
              There is life outside work too.{" "}
              <Link href="/hobbies" className="link-static text-[color:var(--foreground)]">
                See my hobbies <span className="nudge" aria-hidden="true">→</span>
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
