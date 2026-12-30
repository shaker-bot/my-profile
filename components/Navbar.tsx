"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, SquareTerminal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGate } from "./SiteGate";

/*
  One navbar for the whole site. It is mounted once, in the root
  layout, and is the same on every page: the same items in the same
  places, every one of them a link, and one highlight that slides to
  whichever item the reader is on.

  An item is either a section of the home page (`section` is its id) or
  a page of its own. On the home page a section link scrolls to its
  section; from any other page it goes home and lands on it.
*/
type NavItem = { label: string; href: string; section?: string };

const navItems: NavItem[] = [
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Education", href: "/#education", section: "education" },
  { label: "Projects", href: "/projects" },
  { label: "Hobbies", href: "/hobbies" },
];

const sections = navItems.flatMap((item) => (item.section ? [item.section] : []));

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

  // On the home page, follow the section that is under the reader. A
  // section is dropped again when it leaves, so nothing stays lit above
  // the first section or below the last.
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
          else setActiveSection((current) => (current === id ? "" : current));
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

  const isActive = (item: NavItem) =>
    item.section
      ? isHome && activeSection === item.section
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  /* "page" for a page of its own, "location" for a place within one. */
  const current = (item: NavItem) => (isActive(item) ? (item.section ? "location" : "page") : undefined);

  // Already on the home page: scroll there instead of navigating to it.
  const onItemClick = (e: React.MouseEvent, item: NavItem) => {
    setMenuOpen(false);
    if (!item.section || !isHome) return;
    e.preventDefault();
    document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth" });
  };

  const onLogoClick = (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (!isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

      {/* Three columns, so the links sit in the same place whatever is
          on either side of them. */}
      <div
        className={`mx-auto max-w-6xl grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-full pl-2 pr-2 py-1.5 transition-all duration-300 ${
          scrolled || menuOpen ? "glass" : "border border-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={onLogoClick}
          aria-label="Abhishek Mathews, home"
          className="justify-self-start flex items-center gap-3 rounded-full pl-1 pr-3 py-1"
        >
          <Monogram />
          <span className="hidden sm:inline text-[0.975rem] font-medium">Abhishek Mathews</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => onItemClick(e, item)}
                  aria-current={current(item)}
                  className={`relative block px-3.5 py-2 rounded-full text-[0.975rem] transition-colors ${
                    active
                      ? "text-[color:var(--foreground)]"
                      : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-highlight"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="justify-self-end flex items-center gap-1">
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
            // Nearly solid, so headings on the page do not smear through
            // the glass behind the menu's own text.
            style={{ background: "rgba(18, 20, 25, 0.94)" }}
          >
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const active = isActive(item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={(e) => onItemClick(e, item)}
                      aria-current={current(item)}
                      className={`block px-4 py-3.5 rounded-2xl text-xl type-title hover:bg-white/[0.05] ${
                        active ? "bg-white/[0.07]" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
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
