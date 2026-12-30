import Link from "next/link";

export const metadata = {
  title: "Page not found – Abhishek Mathews",
};

/* Shown for any address the site does not have. The navbar and backdrop
   come from the root layout, so this only supplies the message. */
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex items-center px-5 sm:px-6 md:px-10 pt-32 pb-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-[color:var(--muted)]">Error 404</p>
        <h1 className="mt-4 type-display text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] text-balance">
          Nothing lives here
        </h1>
        <p className="mt-6 max-w-md text-[1.125rem] leading-relaxed text-[color:var(--muted)] text-pretty">
          That address doesn&apos;t match a page on this site. It may have moved, or the link may
          have a typo.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back to the home page
          </Link>
          <Link href="/projects" className="btn btn-ghost">
            See my side projects
          </Link>
        </div>
      </div>
    </main>
  );
}
