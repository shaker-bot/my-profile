"use client";

import { motion } from "framer-motion";

/*
  The page's one reveal: a 16px rise and fade on the expo-out curve,
  once, as the block enters. Reduced motion is handled site-wide by
  <MotionConfig reducedMotion="user"> in app/template.tsx.
*/

export const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "h2";
};

export default function Reveal({ children, delay = 0, y = 16, className, as = "div" }: Props) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}
