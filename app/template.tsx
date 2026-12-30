"use client";

import { useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";

/*
  Page transition: a short "signal tune-in" — content settles into
  focus as it rises. MotionConfig makes every framer-motion animation
  site-wide respect the user's reduced-motion preference.

  The filter is cleared once the transition ends. Any filter left on
  this wrapper, even blur(0px), makes it the containing block for
  position: fixed, and the navbar would then scroll away with the page.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  // Marks the page as interactive. The server-rendered HTML is readable
  // before scripts load, so the e2e tests wait for this before clicking.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "1";
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
        exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
