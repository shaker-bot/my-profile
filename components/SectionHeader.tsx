"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  /** Kept for compatibility; the dark premium design does not show indices. */
  index?: string;
  heading: ReactNode;
  headingId: string;
  description: ReactNode;
  /** Kept for compatibility; not shown. */
  status?: string;
  className?: string;
};

export function SectionHeader({
  heading,
  headingId,
  description,
  className = "mb-12 sm:mb-16",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      viewport={{ once: true }}
      className={`grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-4 items-end ${className}`}
    >
      <h2
        id={headingId}
        className="col-span-12 md:col-span-7 type-display text-[2.6rem] sm:text-6xl md:text-[4.5rem] text-balance"
      >
        {heading}
      </h2>
      <p className="col-span-12 md:col-span-5 text-[1.0625rem] leading-relaxed text-[color:var(--muted)] max-w-md md:ml-auto text-pretty">
        {description}
      </p>
    </motion.div>
  );
}
