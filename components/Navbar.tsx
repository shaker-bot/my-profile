"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { person } from "@/lib/content";

/*
  The name sits in the middle; links balance it on either side.
  On phones the links fold behind a menu button.
*/

const left = [
  { label: "Experience", hash: "experience" },
  { label: "Skills", hash: "skills" },
];
const right = [
  { label: "Education", hash: "education" },
  { label: "Hobbies", page: "/hobbies" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[color:var(--muted)] transition-colors hover:text-[color:var(--foreground)] hover:bg-[color:var(--surface)]"
    >
      {dark ? <Sun className="h-[18px] w-[18px]" aria-hidden="true" /> : <Moon className="h-[18px] w-[18px]" aria-hidden="true" />}
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = (l: { hash?: string; page?: string }) => l.page ?? (onHome ? `#${l.hash}` : `/#${l.hash}`);
  const isCurrent = (l: { page?: string }) => l.page === pathname;

  const item = (l: { label: string; hash?: string; page?: string }) => (
    <Link
      key={l.label}
      href={href(l)}
      onClick={() => setOpen(false)}
      aria-current={isCurrent(l) ? "page" : undefined}
      className={`py-2 transition-colors hover:text-[color:var(--accent)] ${
        isCurrent(l) ? "text-[color:var(--foreground)] underline underline-offset-[0.3em] decoration-1" : "text-[color:var(--muted)]"
      }`}
    >
      {l.label}
    </Link>
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-[color:color-mix(in_oklab,var(--background)_92%,transparent)] backdrop-blur-md shadow-[0_1px_0_var(--rule)]"
          : "bg-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-[color:var(--foreground)] focus:px-3 focus:py-2 focus:text-[color:var(--background)]"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="page-x flex justify-between md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-6 py-3 text-[1.0625rem] font-[500]">
        <div className="hidden md:flex items-center gap-7">{left.map(item)}</div>

        <Link
          href="/"
          rel="home"
          className="display text-[1.4rem] sm:text-[1.6rem] tracking-[-0.01em] text-[color:var(--foreground)] whitespace-nowrap"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          {person.name}
        </Link>

        <div className="flex items-center justify-end gap-7">
          <div className="hidden md:flex items-center gap-7">{right.map(item)}</div>
          <ThemeToggle />
          <button
            type="button"
            className="md:hidden inline-flex h-11 items-center px-1 text-[color:var(--muted)]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden page-x pb-6">
          <ul className="flex flex-col text-[1.5rem] display">
            {[...left, ...right].map((l) => (
              <li key={l.label} className="border-t border-[color:var(--rule)]">
                <Link href={href(l)} onClick={() => setOpen(false)} className="block py-3">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
