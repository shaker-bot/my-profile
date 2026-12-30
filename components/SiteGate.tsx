"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Terminal from "./Terminal";

/*
  The home page starts behind a small terminal. Typing `open` (or using
  the skip control) unlocks the site for the rest of the browser session.
  The page is rendered underneath the whole time, so it stays crawlable;
  while locked it is inert and hidden from assistive tech.

  The gate is mounted once, in the root layout, around the navbar and
  every page. That is what lets it remember being opened: going to
  Projects or Hobbies and back does not rebuild it, so the terminal
  does not return. It only ever covers the home page.
*/

export const UNLOCK_KEY = "am-unlocked";

type Gate = {
  locked: boolean;
  /** Unlock the site, optionally scrolling to a section id or going to a page path. */
  unlock: (target?: string) => void;
  /** Bring the terminal back. From another page this goes home first. */
  relock: () => void;
};

const GateContext = createContext<Gate | null>(null);

/** Null only when there is no gate around the caller at all. */
export function useGate() {
  return useContext(GateContext);
}

export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [locked, setLocked] = useState(true);
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const isHome = usePathname() === "/";
  // Whether the terminal is in the way right now.
  const gated = isHome && locked;
  const pendingTarget = useRef<string | undefined>(undefined);
  const siteRef = useRef<HTMLDivElement>(null);

  // `inert` keeps keyboard focus inside the terminal while locked. A
  // session that is already unlocked starts with `locked` still true for
  // one render, so check the flag too rather than deaden the page briefly.
  useEffect(() => {
    const el = siteRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (el) el.inert = gated && document.documentElement.dataset.unlocked !== "1";
  }, [gated]);

  // Restore the session's choice. The inline script in layout.tsx already
  // hid the gate before paint, so this only syncs React state.
  useEffect(() => {
    if (document.documentElement.dataset.unlocked === "1") setLocked(false);
    setPortal(document.body);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (gated) {
      root.style.overflow = "hidden";
      return () => {
        root.style.overflow = "";
      };
    }
  }, [gated]);

  const unlock = useCallback((target?: string) => {
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {
      /* storage unavailable: unlock for this view only */
    }
    // A page path ("/projects") leaves the home page entirely.
    if (target?.startsWith("/")) {
      router.push(target);
    } else {
      pendingTarget.current = target;
    }
    setLocked(false);
  }, [router]);

  const relock = useCallback(() => {
    try {
      sessionStorage.removeItem(UNLOCK_KEY);
    } catch {
      /* ignore */
    }
    delete document.documentElement.dataset.unlocked;
    setLocked(true);
    // The terminal only ever covers the home page.
    if (isHome) window.scrollTo({ top: 0 });
    else router.push("/");
  }, [isHome, router]);

  const afterExit = () => {
    const id = pendingTarget.current;
    pendingTarget.current = undefined;
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  const overlay = (
      <AnimatePresence onExitComplete={afterExit}>
          {gated && (
            <motion.div
              key="gate"
              className="site-gate fixed inset-0 z-[60] flex items-center justify-center px-4 sm:px-6 py-8"
              style={{
                background: "rgba(10, 11, 14, 0.62)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
              }}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.15 } }}
            >
              {/* A quiet way past the terminal for phones and screen readers */}
              <button
                type="button"
                onClick={() => unlock()}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3 py-2 rounded-full text-[0.875rem] text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
              >
                Skip intro
              </button>
              <motion.div
                className="w-full max-w-[780px]"
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? {} : { opacity: 0, y: -28, scale: 0.97, filter: "blur(6px)", transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Terminal onUnlock={unlock} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
  );

  return (
    <GateContext.Provider value={{ locked, unlock, relock }}>
      {/* Hidden only once the terminal is mounted, so the server-rendered
          page stays readable when scripts never run. */}
      <div ref={siteRef} aria-hidden={(portal !== null && gated) || undefined}>
        {children}
      </div>

      {portal ? createPortal(overlay, portal) : overlay}
    </GateContext.Provider>
  );
}
