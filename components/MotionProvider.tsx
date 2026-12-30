"use client";

import { MotionConfig } from "framer-motion";

/* Every framer-motion animation on the site respects the visitor's
   reduced-motion preference. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
