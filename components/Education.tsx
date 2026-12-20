"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const education = [
  {
    degree: "MS in Computer Science",
    institution: "Georgia Institute of Technology",
    location: "Atlanta, GA, USA",
    gpa: "3.71",
    date: "08/2017 - 08/2022",
  },
  {
    degree: "BS in Computer Science",
    institution: "George Mason University",
    location: "Fairfax, VA, USA",
    gpa: "3.42",
    date: "08/2013 - 05/2017",
  },
];

const certifications = [
  { name: "Certified Solutions Architect Associate", issuer: "AWS" },
  { name: "Certified SysOps Associate",              issuer: "AWS" },
];

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-20 sm:py-24 md:py-28 px-5 sm:px-6 md:px-10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading="Education"
          headingId="education-heading"
          path="~/education $ cat degrees.txt"
          description="Two degrees in the field, plus the credentials collected in the long shadow of cloud computing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {education.map((edu, index) => {
            const pct = (parseFloat(edu.gpa) / 4) * 100;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: index * 0.05, ease: "linear" }}
                viewport={{ once: true, amount: 0.2 }}
                className="hud-panel armable flex flex-col p-6 sm:p-8 md:p-10"
                style={index === 0 ? { boxShadow: "var(--shadow-hard)" } : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 mb-8">
                  <span className="mono text-[0.95rem] whitespace-nowrap">{edu.date}</span>
                  <span className="meta">{edu.location}</span>
                </div>

                <h3 className="type-title text-[1.9rem] sm:text-[2.4rem] text-[color:var(--foreground)]">
                  {edu.degree}
                </h3>
                <p className="mono text-[0.95rem] mt-2 text-[color:var(--muted)]">
                  {edu.institution}
                </p>

                {edu.gpa && (
                  <div className="mt-auto pt-10">
                    <p className="flex items-baseline justify-between gap-2 mb-2.5">
                      <span className="mono text-[0.95rem]">GPA: {edu.gpa}</span>
                      <span className="meta">/ 4.00</span>
                    </p>
                    {/* Gauge: a solid bar inside a 2px frame */}
                    <div aria-hidden="true" className="h-4 w-full border-2 border-[color:var(--border)] p-[2px]">
                      <div className="h-full" style={{ width: `${pct}%`, background: "var(--accent)" }} />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ── Certifications ── */}
        <div className="mt-20 sm:mt-24 grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-6 items-start">
          <h3
            id="certifications-heading"
            className="col-span-12 md:col-span-4 type-title text-3xl sm:text-4xl text-[color:var(--foreground)]"
          >
            Certifications
          </h3>
          <ul className="col-span-12 md:col-span-8 border-2 border-[color:var(--border)]">
            {certifications.map((cert, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: index * 0.05, ease: "linear" }}
                viewport={{ once: true }}
                className={`flex items-center gap-5 px-5 sm:px-6 py-5 ${
                  index > 0 ? "border-t-2 border-[color:var(--border)]" : ""
                }`}
              >
                <span
                  className="mono text-[0.85rem] font-medium px-2 py-0.5 shrink-0"
                  style={{ background: "var(--foreground)", color: "var(--background)" }}
                >
                  {cert.issuer}
                </span>
                <p className="type-title text-lg sm:text-2xl text-[color:var(--foreground)]">
                  {cert.name}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
