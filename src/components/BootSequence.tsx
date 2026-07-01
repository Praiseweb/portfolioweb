"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ScrambleText } from "@/components/ScrambleText";

const BOOT_LINES = [
  "> INITIALIZING OPERATOR PROFILE",
  "> MODULES: DEV · QS · PROPTECH ......... OK",
  "> TRUST SIGNAL ......... CALIBRATED",
  "> ACCESS GRANTED",
];

const SESSION_KEY = "pf-booted";

/**
 * Full-screen glitchy terminal boot that resolves into the hero. Plays once per
 * session (sessionStorage) and is skipped entirely under prefers-reduced-motion
 * — the signature interaction from PORTFOLIO_PLAN §3.
 */
export function BootSequence() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Decide whether to play — client-only checks after mount.
  useEffect(() => {
    const alreadyBooted =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduced || alreadyBooted) {
      // Legitimate post-mount read of external state (sessionStorage /
      // matchMedia) that can only be known on the client.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [reduced]);

  const finish = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage unavailable (private mode) — boot just replays.
    }
    document.body.style.overflow = "";
    setVisible(false);
  }, []);

  // When the last line resolves, hold briefly then exit.
  useEffect(() => {
    if (activeIndex < BOOT_LINES.length) return;
    const t = setTimeout(finish, 480);
    return () => clearTimeout(t);
  }, [activeIndex, finish]);

  const progress = Math.round((activeIndex / BOOT_LINES.length) * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* backdrop texture */}
          <div className="hud-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
          <div className="hud-scanlines pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative w-full max-w-md px-6">
            <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-text-muted">
              <span>PF // BOOT</span>
              <span className="text-cyan">{progress}%</span>
            </div>

            <div className="space-y-2 font-mono text-sm">
              {BOOT_LINES.map((line, i) => {
                if (i > activeIndex) return null;
                const isActive = i === activeIndex;
                const isLast = i === BOOT_LINES.length - 1;
                return (
                  <div
                    key={line}
                    className={
                      isLast
                        ? "font-medium text-cyan"
                        : "text-text-muted"
                    }
                  >
                    {isActive ? (
                      <ScrambleText
                        text={line}
                        duration={line.length * 14}
                        onDone={() => setActiveIndex((n) => n + 1)}
                      />
                    ) : (
                      <span>{line}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* progress rail */}
            <div className="mt-6 h-px w-full overflow-hidden bg-line">
              <motion.div
                className="h-full bg-cyan"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
