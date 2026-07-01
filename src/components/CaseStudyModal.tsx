"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* backdrop */}
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="fixed inset-0 -z-10 cursor-default bg-bg/85 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${study.title} case study`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-2xl border border-line bg-panel"
          >
            {/* corner brackets */}
            <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-cyan/70" />
            <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r border-t border-cyan/70" />

            {/* header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-panel/95 px-6 py-4 backdrop-blur">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
                  Case Study
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-text">
                  {study.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-text-muted">
                  {study.meta}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-8 w-8 shrink-0 place-items-center border border-line text-text-muted transition-colors hover:border-cyan hover:text-cyan"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* body */}
            <div className="max-h-[70vh] space-y-6 overflow-y-auto px-6 py-6">
              <Block label="Overview" body={study.overview} />
              <Block label="The Problem" body={study.problem} />
              <Block label="The Approach" body={study.approach} />

              <div>
                <SubLabel>Technical Highlights</SubLabel>
                <ul className="mt-3 space-y-3">
                  {study.highlights.map((h) => (
                    <li key={h.title} className="border-l border-line pl-4">
                      <div className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                        {h.title}
                      </div>
                      <p className="mt-1 font-body text-sm leading-relaxed text-text-muted">
                        {h.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SubLabel>Stack</SubLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  {study.stack.map((s) => (
                    <span
                      key={s}
                      className="border border-line px-2.5 py-1 font-mono text-[11px] text-text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <SubLabel>Why it matters</SubLabel>
                <p className="mt-2 font-body text-sm leading-relaxed text-text">
                  {study.whyItMatters}
                </p>
              </div>

              {study.link && (
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-cyan/40 bg-cyan/5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan transition-colors hover:bg-cyan/15"
                >
                  Visit live site
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-text-muted">
      <span className="h-px w-5 bg-cyan/60" />
      {children}
    </div>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <SubLabel>{label}</SubLabel>
      <p className="mt-2 font-body text-sm leading-relaxed text-text-muted">
        {body}
      </p>
    </div>
  );
}
