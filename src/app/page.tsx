import { Mail } from "lucide-react";
import { BootSequence } from "@/components/BootSequence";
import { WarpField } from "@/components/effects/WarpField";
import { Magnetic } from "@/components/effects/Magnetic";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/BrandIcons";
import { SectionTag } from "@/components/SectionTag";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { CoreStack } from "@/components/sections/CoreStack";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { contactLinks } from "@/data/contact";
import { siteConfig } from "@/data/site";

const contactIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = { Mail, Linkedin: LinkedinIcon, Github: GithubIcon, Twitter: TwitterIcon };

export default function Home() {
  return (
    <>
      <BootSequence />
      <WarpField />
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <CoreStack />
        <SelectedWork />
        <Experience />
        <Education />

        <section
          id="contact"
          className="scroll-mt-24 border-t border-line py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTag index="06" label="Contact" />
            <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Let&apos;s build something structural.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {contactLinks.map((link) => {
                const Icon = contactIcons[link.icon];
                const external = link.href.startsWith("http");
                return (
                  <Magnetic key={link.label} strength={0.2} className="inline-flex">
                    <a
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-3 border border-line bg-panel px-4 py-3 transition-colors duration-300 hover:border-cyan"
                    >
                      <Icon className="h-4 w-4 text-cyan" />
                      <span className="flex flex-col">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                          {link.label}
                        </span>
                        <span className="font-mono text-sm text-text transition-colors group-hover:text-cyan">
                          {link.value}
                        </span>
                      </span>
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted sm:flex-row sm:px-8">
          <span>
            {siteConfig.monogram} {"//"} {siteConfig.name}
          </span>
          <span>© 2026 · Built with Next.js</span>
        </div>
      </footer>
    </>
  );
}
