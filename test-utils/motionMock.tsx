/*
  Shared framer-motion stand-in for unit tests: every motion.<tag>
  renders the plain element without animation props.
*/
import React from "react";

const MOTION_PROPS = new Set([
  "initial", "animate", "exit", "transition", "whileInView", "whileHover",
  "whileTap", "viewport", "variants", "custom", "layout", "layoutId",
]);

const cache = new Map<string, React.ComponentType<any>>();

function make(tag: string) {
  if (!cache.has(tag)) {
    const C = React.forwardRef<any, any>(({ children, ...props }, ref) => {
      const rest: Record<string, unknown> = {};
      for (const k of Object.keys(props)) if (!MOTION_PROPS.has(k)) rest[k] = props[k];
      return React.createElement(tag, { ...rest, ref }, children);
    });
    C.displayName = `motion.${tag}`;
    cache.set(tag, C);
  }
  return cache.get(tag)!;
}

export const motion = new Proxy({}, { get: (_t, tag: string) => make(tag) });
export const AnimatePresence = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
export const MotionConfig = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
export const useReducedMotion = () => true;
