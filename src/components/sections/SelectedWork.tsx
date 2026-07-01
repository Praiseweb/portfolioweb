"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { projects, type Project } from "@/data/projects";
import { caseStudyBySlug, type CaseStudy } from "@/data/caseStudies";

function ProjectCard({
  project,
  onRead,
}: {
  project: Project;
  onRead: (slug: string) => void;
}) {
  const featured = project.featured;
  return (
    <div
      className={`group relative flex h-full flex-col border bg-panel p-6 transition-colors duration-300 ${
        featured
          ? "border-cyan/30 hover:border-cyan"
          : "border-line hover:border-cyan/50"
      }`}
    >
      {featured && (
        <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.22em] text-cyan">
          ★ Featured
        </span>
      )}

      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
        {project.period}
      </div>
      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-text">
        {project.name}
      </h3>
      <div className="mt-1 font-mono text-[11px] leading-relaxed text-text-muted">
        {project.role}
      </div>
      <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-text-muted">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="border border-line px-2 py-0.5 font-mono text-[10px] text-text-muted"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {project.caseStudySlug && (
          <button
            type="button"
            onClick={() => onRead(project.caseStudySlug as string)}
            className="group/btn inline-flex items-center gap-1.5 border border-cyan bg-cyan px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#04121a] transition-colors hover:bg-cyan/85"
          >
            Read case study
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        )}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text transition-colors hover:border-cyan hover:text-cyan"
          >
            {project.linkLabel ?? "Live"}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        {project.confidential && (
          <span className="inline-flex items-center gap-1.5 border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
            <Lock className="h-3.5 w-3.5" />
            Confidential
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const [study, setStudy] = useState<CaseStudy | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const handleRead = (slug: string) => setStudy(caseStudyBySlug(slug) ?? null);

  return (
    <section
      id="work"
      className="relative scroll-mt-24 border-t border-line py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTag index="03" label="Selected Work" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Products I&apos;ve owned end to end.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {featured.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} onRead={handleRead} />
            </Reveal>
          ))}

          <div className="grid gap-3 md:grid-cols-3">
            {rest.map((project, i) => (
              <Reveal key={project.slug} delay={0.05 + i * 0.06}>
                <ProjectCard project={project} onRead={handleRead} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal study={study} onClose={() => setStudy(null)} />
    </section>
  );
}
