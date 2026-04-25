"use client";

import { GlowLink } from "@/components/shared/glow-link";
import { contactSignals } from "@/data/site";

const process = [
  {
    step: "01",
    title: "Strategic briefing",
    description:
      "We align on ambition, timeline, capital logic, and what premium delivery really means for your project.",
  },
  {
    step: "02",
    title: "Feasibility framing",
    description:
      "Our team maps the build logic, technical dependencies, and execution model that can carry the idea forward.",
  },
  {
    step: "03",
    title: "Launch sequence",
    description:
      "Once aligned, Krishna BuildX assembles the engineering, planning, and leadership layer needed to move with confidence.",
  },
] as const;

export function ContactExperience() {
  return (
    <main className="relative overflow-x-clip px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <div className="ambient-orb absolute left-[14%] top-24 h-44 w-44 bg-[rgba(212,175,55,0.12)]" />
      <div className="ambient-orb absolute right-[8%] top-[22rem] h-56 w-56 bg-[rgba(205,211,222,0.08)]" />

      <section className="mx-auto max-w-7xl border-b border-white/10 pb-20">
        <p className="enter-rise headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
          Start Your Project
        </p>
        <h1
          className="enter-rise headline-display mt-6 max-w-5xl text-[clamp(3.6rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[0.08em]"
          style={{ animationDelay: "0.08s" }}
        >
          Premium construction begins with a sharper conversation
        </h1>
        <p
          className="enter-rise mt-8 max-w-3xl text-lg leading-8 text-white/66"
          style={{ animationDelay: "0.18s" }}
        >
          Share the scale, the site, or simply the ambition. Krishna BuildX will shape the next
          step with executive clarity and engineering discipline.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 py-20 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="headline-display text-xs tracking-[0.58em] text-[var(--color-gold-soft)]">
              Signals we optimize for
            </p>
            {contactSignals.map((signal) => (
              <div key={signal} className="border-t border-white/10 pt-5">
                <p className="headline-display text-lg tracking-[0.22em] text-white/84">{signal}</p>
              </div>
            ))}
          </div>

          <GlowLink href="/projects" variant="ghost">
            Explore Projects
          </GlowLink>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-6 py-8 backdrop-blur-2xl md:px-10 md:py-10">
          <div className="absolute inset-0 construction-grid opacity-[0.14]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_28%)]" />
          <form className="relative z-10 grid gap-8">
            <div className="grid gap-8 md:grid-cols-2">
              <label className="block">
                <span className="sr-only">Full Name</span>
                <input className="input-underline" placeholder="Full Name" />
              </label>
              <label className="block">
                <span className="sr-only">Organization</span>
                <input className="input-underline" placeholder="Organization" />
              </label>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <label className="block">
                <span className="sr-only">Email</span>
                <input type="email" className="input-underline" placeholder="Email" />
              </label>
              <label className="block">
                <span className="sr-only">Location</span>
                <input className="input-underline" placeholder="Location" />
              </label>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <label className="block">
                <span className="sr-only">Project Category</span>
                <input className="input-underline" placeholder="Project Category" />
              </label>
              <label className="block">
                <span className="sr-only">Timeline</span>
                <input className="input-underline" placeholder="Timeline" />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Project Brief</span>
              <textarea
                className="input-underline min-h-32 resize-none"
                placeholder="Project Brief"
              />
            </label>

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-sm leading-7 text-white/54">
                We use this brief to shape a tailored intro call, project framing note, and next-step
                recommendations.
              </p>
              <button
                type="button"
                data-cursor="interactive"
                className="metallic-sheen relative inline-flex w-fit items-center justify-center overflow-hidden rounded-full border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(120deg,rgba(212,175,55,0.24),rgba(255,255,255,0.08))] px-6 py-3 text-sm uppercase tracking-[0.34em] text-white"
              >
                Submit Brief
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-y border-white/10 py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          {process.map((item, index) => (
            <div
              key={item.step}
              className="story-line pl-6"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <p className="headline-display text-5xl tracking-[0.12em] text-white/18">{item.step}</p>
              <p className="headline-display mt-6 text-xl tracking-[0.22em] text-white/84">
                {item.title}
              </p>
              <p className="mt-4 text-base leading-8 text-white/58">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
