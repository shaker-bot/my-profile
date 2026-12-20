"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

type Category = {
  title: string;
  skills: string[];
  /** Line-art glyph for the module, drawn in currentColor. */
  glyph: React.ReactNode;
};

const glyphProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "w-5 h-5",
} as const;

const skillCategories: Category[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "TypeScript", "Java", "Golang"],
    glyph: (
      <svg {...glyphProps}>
        <path d="M9 4c-2 0-2.5 1.5-2.5 3v2c0 1.5-.8 2.5-2.5 3 1.7.5 2.5 1.5 2.5 3v2c0 1.5.5 3 2.5 3" />
        <path d="M15 4c2 0 2.5 1.5 2.5 3v2c0 1.5.8 2.5 2.5 3-1.7.5-2.5 1.5-2.5 3v2c0 1.5-.5 3-2.5 3" />
      </svg>
    ),
  },
  {
    title: "Cloud Platforms",
    skills: ["Amazon Web Services (AWS)"],
    glyph: (
      <svg {...glyphProps}>
        <path d="M7 18a4 4 0 1 1 .6-7.95 5.5 5.5 0 0 1 10.7 1.45A3.5 3.5 0 0 1 17.5 18H7Z" />
      </svg>
    ),
  },
  {
    title: "DevOps Tools",
    skills: ["AWS CDK", "Terraform", "Jenkins", "Docker", "Kubernetes"],
    glyph: (
      <svg {...glyphProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2" />
      </svg>
    ),
  },
  {
    title: "Developer Tools",
    skills: ["GitHub", "Cursor", "GitHub Copilot", "Claude Code"],
    glyph: (
      <svg {...glyphProps}>
        <path d="M4 5h16v14H4z" />
        <path d="M7 9l3 3-3 3M12 15h5" />
      </svg>
    ),
  },
  {
    title: "Databases",
    skills: ["DynamoDB", "MongoDB", "PostgreSQL", "MySQL"],
    glyph: (
      <svg {...glyphProps}>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
        <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
        <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
      </svg>
    ),
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24 md:py-28 px-5 sm:px-6 md:px-10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading={<>Skills &amp; Expertise</>}
          headingId="skills-heading"
          path="~/skills $ ls -l"
          description="The working inventory — languages, platforms, and the tools kept within arm's reach."
        />

        {/* One table, one row per category: read across, not around. */}
        <div className="border-2 border-[color:var(--border)]">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: index * 0.04, ease: "linear" }}
              viewport={{ once: true }}
              className={`group grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-4 items-baseline px-6 sm:px-8 md:px-10 py-7 sm:py-9 transition-colors hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-ink)] ${
                index > 0 ? "border-t-2 border-[color:var(--border)]" : ""
              }`}
            >
              <div className="col-span-12 md:col-span-5 flex items-center gap-4">
                <span className="shrink-0 opacity-70">{category.glyph}</span>
                <h3 className="type-title text-2xl sm:text-3xl">{category.title}</h3>
              </div>
              <ul className="col-span-12 md:col-span-7 flex flex-wrap gap-x-7 gap-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="mono text-[1.05rem] sm:text-[1.15rem]">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
