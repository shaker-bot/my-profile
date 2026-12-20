"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  /** Kept for API compatibility; numbering is no longer shown. */
  index?: string;
  heading: ReactNode;
  headingId: string;
  description: ReactNode;
  /** The section's path in the terminal, e.g. "~/experience". */
  path?: string;
  /** Kept for API compatibility; unused in this theme. */
  status?: string;
  className?: string;
};

/*
  A section opens on an inverted slab: the heading in wide capitals,
  the section's path as the window title, one line of description.
*/
export function SectionHeader({
  heading,
  headingId,
  description,
  path,
  className = "mb-12 sm:mb-16",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "linear" }}
      viewport={{ once: true }}
      className={`slab -mx-5 sm:-mx-6 md:mx-0 px-5 sm:px-8 md:px-10 pt-10 pb-8 sm:pt-14 sm:pb-10 ${className}`}
    >
      <div className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-5 items-end">
        <div className="col-span-12 lg:col-span-8">
          <h2
            id={headingId}
            className="type-display text-[clamp(2.4rem,7vw,5.75rem)] text-balance"
          >
            {heading}
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <p className="text-base leading-relaxed lg:text-right max-w-sm lg:ml-auto text-pretty opacity-80">
            {description}
          </p>
          {path && (
            <p className="mono text-[0.85rem] mt-3 lg:text-right opacity-60" aria-hidden="true">
              {path}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
