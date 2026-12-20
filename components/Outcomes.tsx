import Reveal from "./Reveal";
import { outcomes } from "@/lib/content";

/* One figure at full scale, two smaller beside it: unequal weight on purpose. */
export default function Outcomes() {
  const [lead, ...rest] = outcomes;
  return (
    <section aria-labelledby="outcomes-heading" className="page-x py-[clamp(4rem,9vw,9rem)] bg-[color:var(--surface)]">
      <h2 id="outcomes-heading" className="sr-only">
        Selected outcomes
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-14 items-end">
        <Reveal className="lg:col-span-7">
          <p className="display tabular text-[clamp(6rem,20vw,19rem)] leading-[0.85] tracking-[-0.04em] text-[color:var(--accent)]">
            {lead.figure}
          </p>
          <p className="mt-6 max-w-[30ch] text-[clamp(1.25rem,1.8vw,1.75rem)] leading-[1.35]">{lead.text}</p>
        </Reveal>
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-12">
          {rest.map((o) => (
            <Reveal key={o.figure}>
              <p className="display tabular text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">{o.figure}</p>
              <p className="mt-3 max-w-[34ch] text-[color:var(--muted)]">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
