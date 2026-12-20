import Link from "next/link";

/* A quiet pointer to the Hobbies page. */
export default function OffTheClock() {
  return (
    <section aria-labelledby="offclock-heading" className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/hobbies"
          className="group glass relative block overflow-hidden rounded-[32px] p-8 sm:p-12 md:p-14"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(50% 120% at 100% 0%, rgba(217,170,112,0.16), transparent 70%), radial-gradient(40% 90% at 0% 100%, rgba(116,146,186,0.16), transparent 70%)",
            }}
          />
          <div className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-6 items-end">
            <div className="col-span-12 md:col-span-8">
              <h2 id="offclock-heading" className="type-display text-[2.4rem] sm:text-[3.5rem]">
                Off the clock
              </h2>
              <p className="mt-4 max-w-lg text-[1.125rem] text-[color:var(--muted)] text-pretty">
                Games, TV, books and music: what I&apos;m playing, watching and reading right now.
              </p>
            </div>
            <div className="col-span-12 md:col-span-4 md:text-right">
              <span className="btn btn-ghost">
                See my hobbies
                <span className="inline-shift" aria-hidden="true">↗</span>
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
