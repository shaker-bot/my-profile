"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, SquareTerminal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGate } from "./SiteGate";

/* In-page sections on the home page. */
const sectionLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

/* Separate pages. Add new tabs (e.g. Projects) here. */
const pageLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Hobbies", href: "/hobbies" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const gate = useGate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The navbar outlives the page under it, so start over on each one.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }
    const observers: IntersectionObserver[] = [];
    sectionLinks.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(href.slice(1));
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const linkClass = (active: boolean) =>
    `relative px-3.5 py-2 rounded-full text-[0.975rem] transition-colors ${
      active
        ? "text-[color:var(--foreground)] bg-white/[0.07]"
        : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
    }`;

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      aria-label="Primary"
      className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 btn btn-primary"
      >
        Skip to content
      </a>

      <div
        className={`mx-auto max-w-6xl flex items-center justify-between gap-3 rounded-full pl-2 pr-2 py-1.5 transition-all duration-300 ${
          scrolled || menuOpen ? "glass" : "border border-transparent"
        }`}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="AM"
          className="flex items-center gap-3 rounded-full pl-1 pr-3 py-1"
        >
          <Monogram />
          <span className="hidden sm:inline text-[0.975rem] font-medium">Abhishek Mathews</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {sectionLinks.map((link) =>
            isHome ? (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                aria-current={activeSection === link.href.slice(1) ? "true" : undefined}
                className={linkClass(activeSection === link.href.slice(1))}
              >
                {link.label}
              </button>
            ) : (
              <Link key={link.href} href={`/${link.href}`} className={linkClass(false)}>
                {link.label}
              </Link>
            )
          )}
          <span className="mx-1.5 h-4 w-px bg-[color:var(--rule)]" aria-hidden="true" />
          {pageLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={linkClass(pathname === link.href)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {gate && (
            <button
              onClick={gate.relock}
              aria-label="Open the terminal"
              title="Open the terminal"
              className="h-10 w-10 inline-flex items-center justify-center rounded-full text-[color:var(--muted)] hover:text-[color:var(--foreground)] hover:bg-white/[0.06] transition-colors"
            >
              <SquareTerminal className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          )}
          <button
            ref={menuButtonRef}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-white/[0.06]"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            aria-label="Site navigation"
            role="dialog"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="md:hidden glass mt-2 mx-auto max-w-6xl rounded-3xl p-3"
          >
            <ul className="flex flex-col">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  {isHome ? (
                    <button
                      onClick={() => {
                        scrollTo(link.href);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-3.5 rounded-2xl text-xl type-title hover:bg-white/[0.05]"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={`/${link.href}`}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-3.5 rounded-2xl text-xl type-title hover:bg-white/[0.05]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3.5 rounded-2xl text-xl type-title hover:bg-white/[0.05]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="h-9 w-9 rounded-full inline-flex items-center justify-center text-[0.8125rem] font-semibold tracking-tight"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03))",
        border: "1px solid var(--border)",
        color: "var(--foreground)",
      }}
    >
      AM
    </span>
  );
}
