"use client";

import { motion, MotionConfig } from "framer-motion";

/*
  Page transition: a short fade between pages. Opacity only, so no
  transform or filter turns this wrapper into a containing block for
  the fixed terminal intro. MotionConfig makes every framer-motion
  animation respect the reduced-motion preference.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
