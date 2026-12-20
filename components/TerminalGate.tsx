"use client";

import { AnimatePresence, motion } from "framer-motion";
import { person } from "@/lib/profile";
import { useSiteLock } from "./SiteLock";
import Terminal from "./Terminal";

/*
  The first screen: a terminal on warm sand. The only way in is to
  follow its instructions: typing `unlock` fades the sand away while the
  terminal window itself docks into the hero below.
*/
export default function TerminalGate() {
  const { unlocked, unlock } = useSiteLock();

  return (
    <AnimatePresence>
      {!unlocked && (
        <motion.div
          key="gate"
          className="gate fixed inset-0 z-[60] overflow-y-auto"
          style={{ background: "var(--background)" }}
          initial={false}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome terminal"
        >
          {/* Discreet way out for phones and screen readers; on desktop it
              only appears when focused with the keyboard. */}
          <button
            type="button"
            onClick={unlock}
            className="absolute right-4 top-3 z-10 min-h-[44px] px-2 text-[0.9rem] text-[color:var(--muted)] hover:text-[color:var(--foreground)] md:sr-only md:focus:not-sr-only"
          >
            Skip intro
          </button>
          <div className="min-h-full flex flex-col items-center justify-center px-5 py-10 sm:py-16">
            <motion.div
              className="w-full max-w-[44rem]"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="type-display text-[clamp(1.6rem,3vw,2.4rem)] text-center mb-6 sm:mb-8">
                {person.name}
              </p>
            </motion.div>
            <div className="w-full max-w-[44rem]">
              <Terminal variant="gate" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
