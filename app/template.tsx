"use client";

import { motion, MotionConfig } from "framer-motion";

/*
  Page transition: a hard cut with a short fade, like a screen redraw.
  Opacity only — a transform or filter here would make this wrapper the
  containing block for the fixed navbar. MotionConfig makes every
  framer-motion animation site-wide respect reduced motion.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: "linear" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
