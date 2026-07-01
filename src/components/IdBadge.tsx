import Image from "next/image";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

/** Decorative L-bracket for the badge corners. */
function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-3 w-3 border-cyan/70 ${className}`}
    />
  );
}

/**
 * Clearance-card style photo panel (PORTFOLIO_PLAN §4) — cyan-duotone headshot,
 * HUD corner brackets, ID line and status readout.
 */
export function IdBadge() {
  return (
    <div className="relative w-full max-w-xs">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(79,216,232,0.18),transparent_70%)]"
      />

      <div className="relative border border-line bg-panel p-3">
        <Corner className="left-1.5 top-1.5 border-l border-t" />
        <Corner className="right-1.5 top-1.5 border-r border-t" />
        <Corner className="bottom-1.5 left-1.5 border-b border-l" />
        <Corner className="bottom-1.5 right-1.5 border-b border-r" />

        {/* header strip */}
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
          <span className="text-cyan">CLEARANCE</span>
          <span>PF-2026</span>
        </div>

        {/* photo — original colour so the face reads clearly */}
        <div className="relative aspect-[4/5] overflow-hidden border border-line">
          <Image
            src={siteConfig.headshotSrc}
            alt={`${profile.name} — ${profile.badge.title}`}
            fill
            sizes="(max-width: 768px) 80vw, 320px"
            className="object-cover object-top"
            priority
          />
          {/* subtle bottom fade into card (keeps HUD framing, doesn't touch the face) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-panel/80 to-transparent" />
          {/* top cyan line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyan/60" />
        </div>

        {/* identity block */}
        <div className="mt-3 space-y-1">
          <div className="font-display text-lg font-bold leading-none tracking-tight text-text">
            {profile.name}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
            {profile.badge.title}
          </div>
        </div>

        {/* readouts */}
        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-text-muted">{profile.badge.idLine}</span>
          <span className="flex items-center gap-1.5 text-cyan">
            <span className="hud-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
            {profile.badge.status}
          </span>
        </div>

        {/* faux barcode */}
        <div
          aria-hidden="true"
          className="mt-3 flex h-5 items-end gap-px overflow-hidden opacity-60"
        >
          {Array.from({ length: 48 }).map((_, i) => (
            <span
              key={i}
              className="w-px bg-text-muted"
              style={{ height: `${(((i * 37) % 11) + 4) * 8}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
