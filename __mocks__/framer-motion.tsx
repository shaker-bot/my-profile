/* Manual mock: motion.* render as plain elements; hooks return inert values. */
import React from "react";

const MOTION_PROPS = [
  "initial", "animate", "exit", "transition", "whileInView", "whileHover", "whileTap",
  "viewport", "variants", "custom", "layout", "layoutId", "onAnimationComplete",
];

const cache: Record<string, React.ComponentType<any>> = {};
const make = (tag: string) =>
  (cache[tag] ??= React.forwardRef<any, any>(({ children, style, ...props }, ref) => {
    const rest: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(props)) if (!MOTION_PROPS.includes(k)) rest[k] = v;
    const cleanStyle = style
      ? Object.fromEntries(Object.entries(style).filter(([, v]) => typeof v !== "object"))
      : undefined;
    return React.createElement(tag, { ...rest, style: cleanStyle, ref }, children);
  }));

export const motion = new Proxy({}, { get: (_t, tag: string) => make(tag) }) as any;
export const AnimatePresence = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
export const MotionConfig = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
export const LayoutGroup = MotionConfig;
const mv = (v = 0) => ({ get: () => v, set: () => {}, on: () => () => {} });
export const useReducedMotion = () => false;
export const useScroll = () => ({ scrollYProgress: mv(), scrollY: mv() });
export const useSpring = (v: unknown) => v;
export const useTransform = () => mv();
export const useMotionValueEvent = () => {};
