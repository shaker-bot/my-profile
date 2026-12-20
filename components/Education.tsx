"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { certifications, education } from "@/lib/profile";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading="Education"
          headingId="education-heading"
          description="Two degrees in computer science, and two AWS certifications earned along the way."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu, i) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className="glass rounded-[28px] p-7 sm:p-9 flex flex-col"
            >
              <p className="text-[color:var(--muted)] tabular-nums">{edu.date.replace(" - ", " – ")}</p>
              <h3 className="mt-10 sm:mt-14 type-title text-[1.875rem] sm:text-[2.25rem]">{edu.degree}</h3>
              <p className="mt-2 text-[1.125rem]">{edu.institution}</p>
              <div className="mt-8 pt-5 border-t border-[color:var(--rule)] flex items-baseline justify-between text-[color:var(--muted)]">
                <span>{edu.location}</span>
                <span>
                  GPA <span className="text-[color:var(--foreground)] tabular-nums">{edu.gpa}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-4">
          <h3 className="col-span-12 md:col-span-4 text-[color:var(--muted)]">Certifications</h3>
          <ul className="col-span-12 md:col-span-8 border-t border-[color:var(--rule)]">
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className="py-5 border-b border-[color:var(--rule)] flex items-baseline justify-between gap-4"
              >
                <span className="type-title text-[1.375rem] sm:text-[1.625rem]">{cert.name}</span>
                <span className="shrink-0 text-[color:var(--muted)]">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
