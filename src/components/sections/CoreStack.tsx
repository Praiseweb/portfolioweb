import {
  Blocks,
  Bot,
  Cloud,
  Code2,
  Database,
  HardHat,
  Layout,
  Server,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { skillGroups, type LucideIconName } from "@/data/skills";

const ICONS: Record<LucideIconName, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Bot,
  Blocks,
  HardHat,
};

export function CoreStack() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 border-t border-line py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTag index="02" label="Core Stack" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            The toolkit — from cloud infra to the construction site.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon];
            const isHybrid = group.icon === "HardHat";
            return (
              <Reveal key={group.label} delay={0.05 + i * 0.05}>
                <div
                  className={`group h-full border bg-panel p-5 transition-colors duration-300 ${
                    isHybrid
                      ? "border-cyan/30 hover:border-cyan"
                      : "border-line hover:border-cyan/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center border border-line text-cyan transition-colors group-hover:border-cyan/60">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-text">
                        {group.label}
                      </h3>
                    </div>
                    {isHybrid && (
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan">
                        Hybrid edge
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-line px-2.5 py-1 font-mono text-[11px] text-text-muted transition-colors hover:border-cyan/50 hover:text-text"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
