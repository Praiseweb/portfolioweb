"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResumeMenu } from "@/components/ResumeMenu";
import { navItems, resumes, siteConfig } from "@/data/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Monogram + name */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center border border-line bg-panel font-display text-sm font-bold text-cyan transition-colors group-hover:border-cyan">
            {siteConfig.monogram}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted transition-colors group-hover:text-text">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition-colors hover:text-text after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
            <span className="hud-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
            {siteConfig.availability.label}
          </span>

          <ResumeMenu
            align="right"
            triggerClassName="inline-flex items-center gap-2 border border-cyan/40 bg-cyan/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan transition-colors hover:bg-cyan/15"
          />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center border border-line bg-panel text-text md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1 px-5 py-4 font-mono text-sm uppercase tracking-[0.15em] text-text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 transition-colors hover:text-cyan"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-3">
              <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                Résumés
              </div>
              <div className="flex flex-col gap-3">
                {resumes.map((r) => (
                  <a
                    key={r.src}
                    href={r.src}
                    download
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 text-cyan"
                  >
                    <Download className="h-4 w-4" />
                    {r.label}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
