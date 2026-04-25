"use client";

import { GlowLink } from "@/components/shared/glow-link";
import { projects, technologies } from "@/data/site";

export function ProjectsExperience() {
  return (
    <main className="relative overflow-x-clip px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <div className="ambient-orb absolute left-[12%] top-24 h-52 w-52 bg-[rgba(212,175,55,0.12)]" />
      <div className="ambient-orb absolute right-[10%] top-[24rem] h-56 w-56 bg-[rgba(205,211,222,0.08)]" />

      <section className="relative mx-auto max-w-7xl border-b border-white/10 pb-20">
        <p className="enter-rise headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
          Projects Archive
        </p>
        <h1
          className="enter-rise headline-display mt-6 max-w-5xl text-[clamp(3.8rem,8vw,7.2rem)] font-semibold leading-[0.9] tracking-[0.08em]"
          style={{ animationDelay: "0.08s" }}
        >
          Signature work designed to feel inevitable
        </h1>
        <p
          className="enter-rise mt-8 max-w-3xl text-lg leading-8 text-white/66"
          style={{ animationDelay: "0.18s" }}
        >
          Each BuildX project is conceived as a transformation narrative: what existed before, what
          the city needed next, and how engineering, luxury, and coordination converged to deliver
          it.
        </p>
      </section>

      <section className="mx-auto max-w-7xl space-y-24 py-20">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="enter-rise relative overflow-hidden border-t border-white/10 pt-10"
            style={{ animationDelay: `${0.12 + index * 0.06}s` }}
          >
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div className="space-y-5">
                <p className="headline-display text-xs tracking-[0.56em] text-[var(--color-gold-soft)]">
                  {project.region} / {project.type}
                </p>
                <h2 className="headline-display text-[clamp(2.8rem,5vw,5.2rem)] leading-[0.9] tracking-[0.08em]">
                  {project.name}
                </h2>
                <p className="max-w-xl text-base leading-8 text-white/64">{project.description}</p>
                <p className="headline-display text-sm tracking-[0.28em] text-white/72">
                  {project.metric}
                </p>
              </div>

              <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-white/10">
                <div className={`absolute inset-0 ${project.afterClass}`} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.14),rgba(5,5,5,0.82))]" />
                <div className="absolute inset-y-0 left-0 w-[43%] border-r border-white/10">
                  <div className={`absolute inset-0 ${project.beforeClass} opacity-90`} />
                </div>
                <div className="absolute left-[43%] top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.48),transparent)]" />
                <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="space-y-3">
                    <p className="headline-display text-[0.7rem] tracking-[0.42em] text-white/34">
                      Before / {project.beforeLabel}
                    </p>
                    <p className="headline-display text-[0.7rem] tracking-[0.42em] text-[var(--color-gold-soft)]">
                      After / {project.afterLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl border-y border-white/10 py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
              Technology Backdrop
            </p>
            <h2 className="headline-display text-4xl tracking-[0.1em] md:text-5xl">
              How the projects stay this sharp
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {technologies.map((item) => (
              <div key={item.id} className="border-t border-white/10 pt-5">
                <p className="headline-display text-lg tracking-[0.22em] text-white/84">
                  {item.title}
                </p>
                <p className="mt-3 text-base leading-7 text-white/58">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 py-20 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <p className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
            Next Move
          </p>
          <h2 className="headline-display text-4xl tracking-[0.1em] md:text-5xl">
            Let&apos;s design the next build story
          </h2>
          <p className="max-w-xl text-base leading-8 text-white/64">
            Whether the brief starts with a residential tower, a commercial district, or an
            infrastructure corridor, the next step is the same: align ambition with execution.
          </p>
        </div>

        <GlowLink href="/contact">Start Your Project</GlowLink>
      </section>
    </main>
  );
}
