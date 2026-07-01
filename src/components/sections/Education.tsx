import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { certifications, education } from "@/data/certifications";

export function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-24 border-t border-line py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTag index="05" label="Education & Certifications" />
        </Reveal>

        <div className="mt-12 grid gap-3 lg:grid-cols-3">
          {/* Education — spans wider */}
          <Reveal className="lg:col-span-1">
            <div className="flex h-full flex-col border border-cyan/30 bg-panel p-6">
              <span className="grid h-9 w-9 place-items-center border border-line text-cyan">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div className="mt-4 font-display text-xl font-bold tracking-tight text-text">
                {education.degree}
              </div>
              <div className="mt-1 font-mono text-[11px] leading-relaxed text-text-muted">
                {education.institution}
              </div>
              <div className="mt-auto pt-5">
                <div className="font-display text-4xl font-bold text-cyan">
                  {education.grade}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Certifications grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={0.05 + i * 0.06}>
                <div className="group flex h-full items-start justify-between gap-3 border border-line bg-panel p-5 transition-colors duration-300 hover:border-cyan/50">
                  <div>
                    <div className="font-display text-base font-semibold leading-tight tracking-tight text-text">
                      {cert.name}
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                      {cert.issuer}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-cyan">
                    {cert.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
