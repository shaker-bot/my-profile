/*
  Profile facts shared by the page sections and the terminal intro, so
  the two never disagree.
*/

export const RESUME_URL =
  "https://4y8e8soqjtsaruy1.public.blob.vercel-storage.com/AbhishekM_Resume_03132026.pdf";

export const contacts = {
  email: "abhishekd.mathews@gmail.com",
  linkedin: "https://linkedin.com/in/mathewsabhishek",
  github: "https://github.com/shaker-bot",
  base: "McLean, VA",
};

export type Experience = {
  company: string;
  location: string;
  period: string;
  role: string;
  badge: string;
  achievements: string[];
  technologies: string;
};

export const experiences: Experience[] = [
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

export const skillGroups: { title: string; skills: string[] }[] = [
  { title: "Programming languages", skills: ["Python", "TypeScript", "Java", "Golang"] },
  { title: "Cloud platforms", skills: ["Amazon Web Services (AWS)"] },
  { title: "DevOps tools", skills: ["AWS CDK", "Terraform", "Jenkins", "Docker", "Kubernetes"] },
  { title: "Developer tools", skills: ["GitHub", "Cursor", "GitHub Copilot", "Claude Code"] },
  { title: "Databases", skills: ["DynamoDB", "MongoDB", "PostgreSQL", "MySQL"] },
];

export const education = [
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

export const certifications = [
  { name: "Certified Solutions Architect Associate", issuer: "AWS" },
  { name: "Certified SysOps Associate", issuer: "AWS" },
];

/** "04/2026 - Present" → "8 mo", "09/2022 - 04/2025" → "2 yrs 7 mo". */
export function calcTenure(period: string, now: Date = new Date()): string {
  const parts = period.split(" - ");
  if (parts.length !== 2) return "";
  const parseDate = (s: string) => {
    const [m, y] = s.trim().split("/");
    return new Date(parseInt(y), parseInt(m) - 1);
  };
  const start = parseDate(parts[0]);
  const end = parts[1].trim().toLowerCase() === "present" ? now : parseDate(parts[1]);
  const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const out: string[] = [];
  if (years > 0) out.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months > 0) out.push(`${months} mo`);
  return out.join(" ");
}

/** "09/2022 - 04/2025" → "2022 – 2025". */
export function yearsOf(period: string): string {
  const [a, b] = period.split(" - ");
  const y = (s: string) => (s.trim().toLowerCase() === "present" ? "Now" : s.trim().split("/")[1]);
  return `${y(a)} – ${y(b)}`;
}
