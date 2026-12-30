"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

/*
  Page transition: the incoming page fades up a few pixels. Only the
  page content is in here; the navbar, backdrop and terminal gate live
  in the root layout and hold still while it changes.

  Keep this to opacity and transform. A filter on this wrapper (even
  blur(0px)) is slow to paint across a whole page, and it becomes the
  containing block for anything position: fixed inside it.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  // Marks the page as interactive. The server-rendered HTML is readable
  // before scripts load, so the e2e tests wait for this before clicking.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "1";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
