import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { Magnetic } from "@/components/effects/Magnetic";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-line py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTag index="01" label="Identity" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl">
            I build software the way I was trained to build structures.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-text-muted">
            {profile.about}
          </p>
        </Reveal>

        {/* Stat bento */}
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {profile.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 + i * 0.08}>
              <Magnetic strength={0.12} className="block h-full">
                <div className="group relative h-full overflow-hidden border border-line bg-panel p-5 transition-colors duration-300 hover:border-cyan">
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-8 w-8 border-b border-l border-line/80 [clip-path:polygon(100%_0,100%_100%,0_0)] bg-cyan/5 transition-colors duration-300 group-hover:border-cyan/60"
                  />
                  <div className="font-display text-4xl font-bold tracking-tight text-cyan sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-text-muted">
                    {stat.label}
                  </div>
                </div>
              </Magnetic>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
