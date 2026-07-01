"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { RoleRotator } from "@/components/RoleRotator";
import { IdBadge } from "@/components/IdBadge";
import { ResumeMenu } from "@/components/ResumeMenu";
import { Magnetic } from "@/components/effects/Magnetic";
import { Tilt } from "@/components/effects/Tilt";
import { profile } from "@/data/profile";

export function Hero() {
  const reduced = useReducedMotion();

  // Name auto-glitches in a short burst ~once per second (plus on hover).
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    if (reduced) return;
    let off: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setGlitch(true);
      off = setTimeout(() => setGlitch(false), 420);
    }, 1000);
    return () => {
      clearInterval(id);
      clearTimeout(off);
    };
  }, [reduced]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.09, delayChildren: 0.1 },
    },
  };
  const item = reduced
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16"
    >
      {/* backdrop — the warping dot grid is the global WarpField canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_at_50%_0%,rgba(79,216,232,0.08),transparent_65%)]"
      />
      {/* premium scan beam */}
      <div aria-hidden="true" className="hud-beam" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.24em] text-text-muted"
          >
            <span className="text-cyan">{profile.badge.idLine}</span>
            <span className="text-line">/</span>
            <span className="flex items-center gap-1.5">
              <span className="hud-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
              STATUS: {profile.badge.status}
            </span>
          </motion.p>

          <motion.h1
            variants={item}
            className="hud-glitch mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight text-text sm:text-6xl lg:text-7xl"
            data-text={profile.name}
            data-glitch={glitch ? "true" : undefined}
          >
            {profile.name}
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl"
          >
            <RoleRotator roles={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-body text-base leading-relaxed text-text-muted"
          >
            {profile.positioning}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic className="inline-flex">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border border-cyan bg-cyan px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-[#04121a] transition-colors hover:bg-cyan/85"
              >
                View Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <ResumeMenu
              align="left"
              triggerClassName="inline-flex items-center gap-2 border border-line bg-panel px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-text transition-colors hover:border-cyan hover:text-cyan"
            />
            <Magnetic className="inline-flex">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-3 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-text-muted transition-colors hover:text-cyan"
              >
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right: ID badge */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt>
            <IdBadge />
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
