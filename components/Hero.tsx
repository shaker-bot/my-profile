import Image from "next/image";
import { person } from "@/lib/content";

const stories = [
  {
    company: "Alarm.com",
    text: "Leading an Auth0 headless sign-in proof of concept, brokered through Keycloak OIDC, on the Platform IAM team.",
    href: "#alarm-com",
  },
  {
    company: "Capital One",
    text: "Built just-in-time AWS access that made high-risk issue resolution fifty percent faster.",
    href: "#capital-one-platform",
  },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="page-x pt-[clamp(2.5rem,7vw,7rem)] pb-[clamp(4rem,9vw,9rem)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-10">
        <div className="lg:col-span-8 flex flex-col">
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="text-[clamp(2.5rem,5.6vw,6.5rem)] tracking-[-0.025em] max-w-[15ch] outline-none"
          >
            I build cloud platforms and <span className="whitespace-nowrap">sign-in</span> systems that hold up at scale.
          </h1>

          <p className="mt-8 max-w-[40ch] text-[clamp(1.125rem,1.4vw,1.5rem)] leading-[1.45] text-[color:var(--muted)]">
            {person.name}, {person.role.toLowerCase()} with 8+ years of experience in cloud
            infrastructure, DevOps and full-stack work. Based in {person.base}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={person.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download résumé (PDF, opens in a new tab)"
              className="button"
            >
              Download résumé
            </a>
            <a href={`mailto:${person.email}`} className="button button--quiet">
              Email me
            </a>
          </div>

          <ul className="mt-auto pt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-[var(--space)] gap-y-8 max-w-4xl">
            {stories.map((s) => (
              <li key={s.company}>
                <a href={s.href} className="group block">
                  <h2 className="text-[1.35rem] tracking-[-0.01em] group-hover:text-[color:var(--accent)] transition-colors">
                    {s.company}
                  </h2>
                  <p className="mt-2 text-[color:var(--muted)] max-w-[38ch]">{s.text}</p>
                  <span className="mt-3 inline-block link text-[0.95rem]">Read the entry</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-4 lg:row-start-1 lg:col-start-9 order-first lg:order-none">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[3/4] overflow-hidden bg-[color:var(--surface)]">
            <Image
              src="/IMG-1327.jpg"
              alt="Abhishek Mathews on a granite summit above the sea"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover object-[30%_75%] lg:object-[30%_50%]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
