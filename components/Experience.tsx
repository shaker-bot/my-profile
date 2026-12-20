"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

function calcTenure(period: string): string {
  const parts = period.split(" - ");
  if (parts.length !== 2) return "";
  const parseDate = (s: string) => {
    const [m, y] = s.trim().split("/");
    return new Date(parseInt(y), parseInt(m) - 1);
  };
  const start = parseDate(parts[0]);
  const end = parts[1].trim().toLowerCase() === "present" ? new Date() : parseDate(parts[1]);
  const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts2 = [];
  if (years > 0) parts2.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months > 0) parts2.push(`${months} mo`);
  return parts2.join(" ");
}

const experiences = [
  {
    company: "Alarm.com",
    location: "Tysons, VA, USA",
    period: "04/2026 - Present",
    role: "Senior Software Engineer",
    badge: "Platform IAM",
    achievements: [
      "Led the initial POC for an Auth0 headless authentication flow, integrating it with Alarm.com's internal Keycloak OIDC broker server.",
      "Authored knowledge base documentation on authentication and authorization flows to onboard incoming software engineers.",
      "Led the migration of credential data to a new team-owned database, enabling newly released APIs to authenticate against it.",
    ],
    technologies: "C#, .NET, Auth0, Keycloak, OIDC, Configuration-as-Code",
  },
  {
    company: "Capital One",
    location: "McLean, VA, USA",
    period: "09/2022 - 04/2025",
    role: "Senior Software Engineer",
    badge: "Platform & Developer Tools",
    achievements: [
      "Led architecting and implementation of high risk issue resolution by creating just-in-time AWS access feature, resulting in fifty percent faster issue resolution time.",
      "Collaborated with team to improve app functionality, leading redesign of Auth and data access and achieving 20% decrease in user complaints.",
      "Implemented compliant database deployments by integrating with internal CI/CD tooling, reducing manual work by 50% and increasing data security.",
      "Released controlled deployment acceleration feature which runs on thousands of developer pipelines to save hundreds of hours and decreasing deployment time by 40%",
      "Overhauled user entitlement access in an internal CLI tooling in order to improve data retrieval/filtering around AWS IAM entitlements, especially for users with thousands of results",
    ],
    technologies: "Python, FastAPI, AWS Lambda, AWS DynamoDB, AWS RDS, Jenkins, Golang, Typescript, Angular, AWS IAM, Boto3, PostgreSQL, YAML, React, Redux, GraphQL",
  },
  {
    company: "Extend",
    location: "USA, Remote",
    period: "07/2021 - 07/2022",
    role: "Senior Software Engineer",
    badge: "Consumer Application",
    achievements: [
      "Designed and Released Customer-Facing Portal For Purchased Warranty Experience",
      "Helped design and build authentication flow along with the security team",
      "Built, updated, and maintained key API endpoints used by the application",
      "Brought new engineers up to speed with technology stack, architecture, and deployment patterns",
    ],
    technologies: "Typescript, NodeJS, AWS Lambda, AWS SQS, AWS DynamoDB/Table Streams, React/Redux, Chakra UI, AWS Cognito, Github Actions",
  },
  {
    company: "Capital One",
    location: "McLean, VA, USA",
    period: "03/2019 - 07/2021",
    role: "Senior Software Engineer",
    badge: "Cloud Cost & Compliance",
    achievements: [
      "Led refactor and implementation of EC2/ECS off-hours solution that optimized cost for AWS resources across thousands of non-production accounts.",
      "Implemented Cloud Custodian policies and visual emails to drive compliance and cost objectives",
      "Architected Off-Hours solution for database management in order to gain more cloud cost-savings.",
      "Designed and implemented a proof of concept solution to assist developers in producing IAM policies that used least-privilege principles based on their applications usage in non-production environments.",
    ],
    technologies: "Python, AWS Lambda, AWS DynamoDB, AWS RDS, AWS IAM, Boto3, Cloud Custodian, YAML",
  },
  {
    company: "Cloudreach",
    location: "Reston, VA, USA",
    period: "06/2018 - 03/2019",
    role: "Cloud Systems Developer",
    badge: "Consulting",
    achievements: [
      "Executed Cloud Infrastructure standups for a large Financial Organization",
      "Supported front door tickets and requests to build out one-off resources",
      "Conducted cloud platform auditing using Cloud Custodian policies",
    ],
    technologies: "",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-20 sm:py-24 md:py-28 px-5 sm:px-6 md:px-10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading="Work Experience"
          headingId="experience-heading"
          path="~/experience $ cat history.log"
          description="Identity, platform engineering, cloud cost, and consumer products — the systems and the teams that ship them."
        />

        <ol className="border-2 border-[color:var(--border)]">
          {experiences.map((exp, index) => {
            const isActive = exp.period.endsWith("Present");
            const tenure = calcTenure(exp.period);
            return (
              <motion.li
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "linear" }}
                viewport={{ once: true, amount: 0.15 }}
                className="log-row group grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-5 p-6 sm:p-8 md:p-10 transition-colors hover:bg-[color:var(--surface)]"
              >
                {/* When and where */}
                <div className="col-span-12 md:col-span-3 flex flex-col gap-1.5">
                  <span className="mono text-[0.95rem] text-[color:var(--foreground)] whitespace-nowrap">
                    {exp.period}
                  </span>
                  {tenure && <span className="meta">· {tenure}</span>}
                  <span className="meta">{exp.location}</span>
                  {isActive && (
                    <span className="mt-2 inline-flex items-center gap-2 mono text-[0.85rem] text-[color:var(--accent)]">
                      <span className="status-dot" aria-hidden="true" />
                      Current role
                    </span>
                  )}
                </div>

                {/* What */}
                <div className="col-span-12 md:col-span-9">
                  <h3 className="type-title text-[2rem] sm:text-[2.6rem] md:text-5xl text-[color:var(--foreground)] transition-colors group-hover:text-[color:var(--accent)]">
                    {exp.company}
                  </h3>
                  <p className="mono text-[0.95rem] mt-2 mb-7 text-[color:var(--muted)]">
                    <span className="text-[color:var(--foreground)]">{exp.role}</span>
                    {exp.badge && <> · {exp.badge}</>}
                  </p>

                  <ul className="space-y-3 max-w-3xl">
                    {exp.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-[auto,1fr] gap-4 text-[1.02rem] leading-relaxed text-[color:var(--foreground)]"
                      >
                        <span aria-hidden="true" className="mono text-[color:var(--accent)]">—</span>
                        <span className="text-pretty">{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-[auto,1fr] gap-2 md:gap-5 items-baseline">
                      <span className="meta shrink-0">Technologies Used:</span>
                      <ul className="flex flex-wrap gap-x-1 gap-y-1.5" aria-label="Technologies used">
                        {exp.technologies.split(",").map((tech, i, all) => (
                          <li key={tech.trim()} className="mono text-[0.85rem] text-[color:var(--muted)]">
                            <span className="text-[color:var(--foreground)]">{tech.trim()}</span>
                            {i < all.length - 1 && <span aria-hidden="true">,</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
