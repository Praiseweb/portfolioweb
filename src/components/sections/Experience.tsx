import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-line py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTag index="04" label="Experience" />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Two career tracks, one throughline.
            </h2>
            {/* legend */}
            <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan" />
                Development
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-orange" />
                Construction
              </span>
            </div>
          </div>
        </Reveal>

        <ol className="mt-12 border-l border-line">
          {experience.map((role, i) => {
            const isDev = role.category === "dev";
            return (
              <Reveal key={`${role.role}-${role.period}`} delay={0.04 * i}>
                <li className="relative pb-9 pl-8 last:pb-0">
                  {/* node */}
                  <span
                    className={`absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-bg ${
                      isDev ? "bg-cyan" : "bg-orange"
                    }`}
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-text">
                        {role.role}
                        {role.nda && (
                          <span className="ml-2 border border-line px-1.5 py-0.5 align-middle font-mono text-[9px] uppercase tracking-[0.16em] text-text-muted">
                            NDA
                          </span>
                        )}
                      </h3>
                      <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                        {role.org}
                      </div>
                    </div>
                    <div
                      className={`shrink-0 font-mono text-[11px] tracking-[0.1em] ${
                        isDev ? "text-cyan" : "text-orange"
                      }`}
                    >
                      {role.period}
                    </div>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
