"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/*
  The home page starts behind the terminal. Unlocking is remembered for
  the browser session, so moving to /hobbies and back doesn't lock you
  out again. Pages without a terminal are simply unlocked.
*/

export const UNLOCK_KEY = "am-site-unlocked";

type LockState = {
  unlocked: boolean;
  /** true when the site was already unlocked on arrival (no animation) */
  arrivedUnlocked: boolean;
  unlock: () => void;
  lock: () => void;
};

const SiteLockContext = createContext<LockState>({
  unlocked: true,
  arrivedUnlocked: true,
  unlock: () => {},
  lock: () => {},
});

export function useSiteLock() {
  return useContext(SiteLockContext);
}

export function SiteLockProvider({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [arrivedUnlocked, setArrivedUnlocked] = useState(false);

  useEffect(() => {
    let remembered = false;
    try {
      remembered = sessionStorage.getItem(UNLOCK_KEY) === "1";
    } catch {}
    if (remembered) {
      setArrivedUnlocked(true);
      setUnlocked(true);
    }
  }, []);

  // While locked: no page scroll, and the page underneath is inert.
  useEffect(() => {
    const root = document.documentElement;
    const site = document.getElementById("site");
    if (unlocked) {
      root.style.removeProperty("overflow");
      root.dataset.unlocked = "1";
      if (site) site.inert = false;
    } else {
      root.style.overflow = "hidden";
      delete root.dataset.unlocked;
      if (site) site.inert = true;
    }
  }, [unlocked]);

  const unlock = useCallback(() => {
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {}
    window.scrollTo(0, 0);
    setUnlocked(true);
  }, []);

  const lock = useCallback(() => {
    try {
      sessionStorage.removeItem(UNLOCK_KEY);
    } catch {}
    window.scrollTo(0, 0);
    setArrivedUnlocked(false);
    setUnlocked(false);
  }, []);

  return (
    <SiteLockContext.Provider value={{ unlocked, arrivedUnlocked, unlock, lock }}>
      {children}
    </SiteLockContext.Provider>
  );
}
