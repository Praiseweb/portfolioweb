"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { resumes } from "@/data/site";

interface ResumeMenuProps {
  triggerClassName?: string;
  align?: "left" | "right";
  label?: string;
}

/** Dropdown offering both résumés (hybrid CV + strictly-tech). */
export function ResumeMenu({
  triggerClassName,
  align = "right",
  label = "Resume",
}: ResumeMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(triggerClassName)}
      >
        <Download className="h-3.5 w-3.5" />
        {label}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={cn(
            "absolute top-full z-50 mt-2 w-64 border border-line bg-panel p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.75)]",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {resumes.map((r) => (
            <a
              key={r.src}
              href={r.src}
              download
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-start gap-3 border border-transparent p-2.5 transition-colors hover:border-line hover:bg-bg"
            >
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <span className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text">
                  {r.label}
                </span>
                <span className="font-mono text-[10px] leading-relaxed text-text-muted">
                  {r.description}
                </span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
