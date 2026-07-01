"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ScrambleText } from "@/components/ScrambleText";

interface RoleRotatorProps {
  roles: string[];
  className?: string;
  /** Time each role is held, in ms. */
  interval?: number;
}

/** Cycles the hero roles with a decode transition between each. */
export function RoleRotator({
  roles,
  className,
  interval = 2800,
}: RoleRotatorProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return; // hold the first role — no auto-motion
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, interval);
    return () => clearInterval(id);
  }, [roles.length, interval, reduced]);

  const role = roles[index];

  return (
    <span className={className}>
      <span aria-hidden="true" className="text-cyan">
        {"// "}
      </span>
      <ScrambleText key={index} text={role} duration={role.length * 24} />
    </span>
  );
}
