"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>*#=+";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Total decode time in ms. */
  duration?: number;
  /** Delay before the decode starts, in ms. */
  delay?: number;
  /** Fires once the text has fully resolved. */
  onDone?: () => void;
}

/**
 * Left-to-right "decode" effect: characters churn through random glyphs and
 * resolve to the target text. Re-runs whenever `text` changes. Respects
 * prefers-reduced-motion by rendering the final text immediately.
 */
export function ScrambleText({
  text,
  className,
  duration = 700,
  delay = 0,
  onDone,
}: ScrambleTextProps) {
  const reduced = useReducedMotion();
  const [output, setOutput] = useState("");
  const onDoneRef = useRef(onDone);

  // Keep the latest callback without restarting the animation effect.
  useEffect(() => {
    onDoneRef.current = onDone;
  });

  // Reduced motion: skip the animation, show the final text (derived below).
  const display = reduced ? text : output;

  useEffect(() => {
    if (reduced) {
      onDoneRef.current?.();
      return;
    }

    let raf = 0;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      if (elapsed < delay) {
        raf = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (elapsed - delay) / duration);
      const revealed = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (i < revealed || ch === " ") {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setOutput(next);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setOutput(text);
        onDoneRef.current?.();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, delay, reduced]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
