"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { StatusDot } from "./hud";

const sectionLinks = [
  { label: "Experience", href: "#experience", num: "01" },
  { label: "Skills",     href: "#skills",     num: "02" },
  { label: "Education",  href: "#education",  num: "03" },
];

/* Local console clock, rendered only after mount to stay hydration-safe. */
function Clock() {
  const [now, setNow] = useState<string>(() =>
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );

  useEffect(() => {
    const id = setInterval(
      () => setNow(new Date().toLocaleTimeString("en-GB", { hour12: false })),
      1000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <span
      aria-hidden="true"
      className="mono text-[0.8rem] tabular-nums text-[color:var(--muted)] hidden lg:inline"
    >
      {now}
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = sectionLinks.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSectionClick = (href: string) => {
    scrollTo(href);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
      aria-label="Primary"
      className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? "is-scrolled" : ""}`}
      style={{
        background: "var(--background)",
        borderBottom: "2px solid var(--border)",
      }}
    >
      {/* Scroll telemetry — the registration bar doubles as a progress gauge */}
      <div
        className="h-[4px]"
        style={{ background: "transparent" }}
        aria-hidden="true"
      >
        <div
          className="h-full origin-left"
          style={{
            background: "var(--accent)",
            transform: `scaleX(${progress})`,
          }}
        />
      </div>

      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-2 focus-visible:z-[60] focus-visible:px-3 focus-visible:py-1.5 focus-visible:font-mono focus-visible:text-sm"
        style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 h-14 flex items-center justify-between gap-2">
        {/* ── Callsign ── */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="Back to top"
          className="group flex items-center gap-3 min-h-[44px] text-[color:var(--foreground)]"
        >
          <span
            className="mono text-[0.85rem] font-medium px-2 py-1.5 leading-none transition-colors group-hover:bg-[color:var(--accent)] group-hover:text-[color:var(--accent-ink)]"
            style={{ background: "var(--foreground)", color: "var(--background)" }}
          >
            AM
          </span>
          <span className="hidden md:inline mono text-[0.85rem]" aria-hidden="true">abhishek-mathews</span>
        </button>

        {/* ── Section nav (desktop) ── */}
        <div className="hidden sm:flex items-center gap-1">
          {isHome
            ? sectionLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative px-3 py-2 transition-colors ${
                      isActive
                        ? "text-[color:var(--accent)]"
                        : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]"
                    }`}
                  >
                    <span className="flex items-baseline gap-0">
                      <span aria-hidden="true" className="mono text-[0.88rem] opacity-50">/</span>
                      <span className="mono text-[0.88rem] lowercase">
                        {link.label}
                      </span>
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-3 right-3 bottom-1 h-[2px]"
                        style={{ background: "var(--accent)" }}
                      />
                    ) : (
                      <span
                        className="absolute left-3 right-3 bottom-1 h-[2px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                        style={{ background: "currentColor" }}
                      />
                    )}
                  </button>
                );
              })
            : sectionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={`/${link.href}`}
                  className="group relative px-3 py-2 text-[color:var(--foreground)] hover:text-[color:var(--accent)] transition-colors"
                >
                  <span className="flex items-baseline gap-0">
                    <span aria-hidden="true" className="mono text-[0.88rem] opacity-50">/</span>
                    <span className="mono text-[0.88rem] lowercase">{link.label}</span>
                  </span>
                  <span
                    className="absolute left-3 right-3 bottom-1 h-[2px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                    style={{ background: "currentColor" }}
                  />
                </Link>
              ))}

          <Link
            href="/hobbies"
            aria-current={pathname === "/hobbies" ? "page" : undefined}
            className={`group relative px-3 py-2 transition-colors ${
              pathname === "/hobbies"
                ? "text-[color:var(--accent)]"
                : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]"
            }`}
          >
            <span className="flex items-baseline gap-0">
              <span aria-hidden="true" className="mono text-[0.88rem] opacity-50">/</span>
              <span className="mono text-[0.88rem] lowercase">Hobbies</span>
            </span>
            {pathname === "/hobbies" ? (
              <span
                className="absolute left-3 right-3 bottom-1 h-[2px]"
                style={{ background: "var(--accent)" }}
              />
            ) : (
              <span
                className="absolute left-3 right-3 bottom-1 h-[2px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                style={{ background: "currentColor" }}
              />
            )}
          </Link>
        </div>

        {/* ── Telemetry + controls ── */}
        <div className="flex items-center gap-3">
          {mounted && <Clock />}
          <span
            aria-hidden="true"
            className="hidden md:flex items-center gap-2 mono text-[0.8rem]"
          >
            <StatusDot />
            <span style={{ color: "var(--accent)" }}>online</span>
          </span>

          {/* Theme toggle */}
          <AnimatePresence mode="wait">
            {mounted && (
              <motion.button
                key={theme}
                initial={{ opacity: 0, rotate: -60 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 60 }}
                transition={{ duration: 0.25 }}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="w-11 h-11 flex items-center justify-center transition-colors hover:text-[color:var(--accent)]"
                style={{ color: "var(--foreground)" }}
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.button>
            )}
          </AnimatePresence>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden w-11 h-11 flex items-center justify-center transition-colors hover:text-[color:var(--accent)]"
            style={{ color: "var(--foreground)" }}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu panel ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-panel"
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden border-t"
            style={{
              background: "var(--background)",
              borderColor: "var(--border)",
            }}
          >
            <ul className="px-5 py-3">
              {isHome
                ? sectionLinks.map((link) => {
                    const id = link.href.slice(1);
                    const isActive = activeSection === id;
                    return (
                      <li key={link.href}>
                        <button
                          onClick={() => handleSectionClick(link.href)}
                          aria-current={isActive ? "location" : undefined}
                          className={`w-full flex items-baseline justify-between py-4 min-h-[44px] transition-colors ${
                            isActive
                              ? "text-[color:var(--accent)]"
                              : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]"
                          }`}
                          style={{ borderBottom: "2px solid var(--border)" }}
                        >
                          <span className="flex items-baseline gap-3">
                            <span aria-hidden="true" className="mono text-sm opacity-50">~/</span>
                            <span className="type-title text-xl leading-none">
                              {link.label}
                            </span>
                          </span>
                          <span aria-hidden="true" className="mono text-sm opacity-60">
                            {isActive ? "Here" : "Jump →"}
                          </span>
                        </button>
                      </li>
                    );
                  })
                : sectionLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={`/${link.href}`}
                        onClick={() => setMenuOpen(false)}
                        className="w-full flex items-baseline justify-between py-4 min-h-[44px] text-[color:var(--foreground)] hover:text-[color:var(--accent)] transition-colors"
                        style={{ borderBottom: "2px solid var(--border)" }}
                      >
                        <span className="flex items-baseline gap-3">
                          <span aria-hidden="true" className="mono text-sm opacity-50">~/</span>
                          <span className="type-title text-xl leading-none">
                            {link.label}
                          </span>
                        </span>
                        <span aria-hidden="true" className="mono text-sm opacity-60">Jump →</span>
                      </Link>
                    </li>
                  ))}
              <li>
                <Link
                  href="/hobbies"
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === "/hobbies" ? "page" : undefined}
                  className={`w-full flex items-baseline justify-between py-4 min-h-[44px] transition-colors ${
                    pathname === "/hobbies"
                      ? "text-[color:var(--accent)]"
                      : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]"
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="mono text-sm opacity-50">~/</span>
                    <span className="type-title text-xl leading-none">Hobbies</span>
                  </span>
                  <span aria-hidden="true" className="mono text-sm opacity-60">
                    {pathname === "/hobbies" ? "Here" : "Visit →"}
                  </span>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
