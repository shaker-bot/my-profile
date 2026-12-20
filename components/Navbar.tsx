"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { EASE } from "./Reveal";

const sectionLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const obs: IntersectionObserver[] = [];
    sectionLinks.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const o = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) setActive(href.slice(1));
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = mounted && resolvedTheme === "dark";

  const linkClass = (on: boolean) =>
    `link text-[1rem] font-medium transition-colors ${
      on ? "text-[color:var(--accent)]" : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]"
    }`;

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500"
      style={{
        background: scrolled ? "color-mix(in oklab, var(--background) 86%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(14px) saturate(1.2)" : undefined,
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(1.2)" : undefined,
        boxShadow: scrolled ? "0 1px 0 var(--rule)" : "none",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[color:var(--foreground)] focus:text-[color:var(--background)]"
      >
        Skip to main content
      </a>

      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        {isHome ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="type-title text-[1.4rem] hover:text-[color:var(--accent)] transition-colors"
            aria-label="Abhishek Mathews, back to top"
          >
            Abhishek Mathews
          </button>
        ) : (
          <Link
            href="/"
            rel="home"
            className="type-title text-[1.4rem] hover:text-[color:var(--accent)] transition-colors"
          >
            Abhishek Mathews
          </Link>
        )}

        <div className="hidden md:flex items-center gap-7">
          {sectionLinks.map((l) =>
            isHome ? (
              <button
                key={l.href}
                type="button"
                onClick={() => go(l.href)}
                aria-current={active === l.href.slice(1) ? "true" : undefined}
                className={linkClass(active === l.href.slice(1))}
              >
                {l.label}
              </button>
            ) : (
              <Link key={l.href} href={`/${l.href}`} className={linkClass(false)}>
                {l.label}
              </Link>
            )
          )}
          <Link
            href="/hobbies"
            aria-current={pathname === "/hobbies" ? "page" : undefined}
            className={linkClass(pathname === "/hobbies")}
          >
            Hobbies
          </Link>
          <ThemeButton isDark={isDark} onToggle={() => setTheme(isDark ? "light" : "dark")} />
        </div>

        <div className="flex md:hidden items-center gap-1">
          <ThemeButton isDark={isDark} onToggle={() => setTheme(isDark ? "light" : "dark")} />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-[color:var(--surface-2)] transition-colors"
          >
            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isHome && (
        <motion.span className="progress-line" style={{ scaleX: progress }} aria-hidden="true" />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="md:hidden border-t border-[color:var(--rule)]"
            style={{ background: "var(--background)" }}
          >
            <ul className="wrap py-4" aria-label="Site navigation">
              {sectionLinks.map((l) => (
                <li key={l.href}>
                  {isHome ? (
                    <button
                      type="button"
                      onClick={() => go(l.href)}
                      className="w-full text-left py-3 type-title text-[1.6rem] hover:text-[color:var(--accent)]"
                    >
                      {l.label}
                    </button>
                  ) : (
                    <Link
                      href={`/${l.href}`}
                      onClick={() => setOpen(false)}
                      className="block py-3 type-title text-[1.6rem] hover:text-[color:var(--accent)]"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/hobbies"
                  onClick={() => setOpen(false)}
                  className="block py-3 type-title text-[1.6rem] hover:text-[color:var(--accent)]"
                >
                  Hobbies
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function ThemeButton({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="flex h-11 w-11 items-center justify-center rounded-full text-[color:var(--foreground)] hover:bg-[color:var(--surface-2)] transition-colors"
    >
      {isDark ? <Sun className="w-[18px] h-[18px]" aria-hidden="true" /> : <Moon className="w-[18px] h-[18px]" aria-hidden="true" />}
    </button>
  );
}
