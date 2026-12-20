"use client";

import { motion, MotionConfig } from "framer-motion";

/*
  Page transition: a short fade between routes. (A transform here would
  break the sticky "What changed" stage and fixed overlays.) MotionConfig makes every framer-motion animation
  site-wide respect the user's reduced-motion preference.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
