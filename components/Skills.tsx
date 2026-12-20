"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { skillGroups } from "@/lib/profile";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading={<>Skills &amp; expertise</>}
          headingId="skills-heading"
          description="The working inventory: languages, platforms and the tools kept within reach."
        />

        <dl className="border-t border-[color:var(--rule)]">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
              className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-3 py-7 sm:py-9 border-b border-[color:var(--rule)]"
            >
              <dt className="col-span-12 md:col-span-4 text-[color:var(--muted)] pt-1">{group.title}</dt>
              <dd className="col-span-12 md:col-span-8 flex flex-wrap gap-x-3 gap-y-2">
                {group.skills.map((skill, j) => (
                  <span key={skill} className="type-title text-[1.625rem] sm:text-[2.125rem]">
                    {skill}
                    {j < group.skills.length - 1 && (
                      <span className="text-[color:var(--muted-2)]" aria-hidden="true">,</span>
                    )}
                  </span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
