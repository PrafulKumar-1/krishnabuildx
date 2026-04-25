"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { GlowLink } from "@/components/shared/glow-link";
import { ServiceStory } from "@/components/home/service-story";
import { HeroScene } from "@/components/three/hero-scene";
import { projects, services, stats, technologies } from "@/data/site";
import { useIsMobile } from "@/hooks/use-is-mobile";

const heroLines = ["We Build", "the Future", "of Infrastructure"];

export function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!rootRef.current || isMobile) {
      return;
    }

    const root = rootRef.current;

    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      root.style.setProperty("--pointer-x", x.toFixed(4));
      root.style.setProperty("--pointer-y", y.toFixed(4));
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [isMobile]);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    const revealElements = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const counterElements = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>("[data-counter-target]"),
    );

    const animateCounter = (element: HTMLElement) => {
      const target = Number(element.dataset.counterTarget ?? 0);
      const suffix = element.dataset.suffix ?? "";
      const decimals = Number(element.dataset.decimals ?? 0);
      const duration = 1800;
      const startedAt = performance.now();

      const step = (time: number) => {
        const progress = Math.min(1, (time - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        const label = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

        element.textContent = `${label}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );

    counterElements.forEach((element) => counterObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  return (
    <main
      ref={rootRef}
      className="relative overflow-x-clip pt-0"
      style={
        {
          "--pointer-x": 0,
          "--pointer-y": 0,
        } as CSSProperties
      }
    >
      <div
        className="ambient-orb absolute left-[10%] top-24 h-48 w-48 bg-[rgba(212,175,55,0.12)]"
        style={{
          transform:
            "translate3d(calc(var(--pointer-x) * -16px), calc(var(--pointer-y) * -12px), 0)",
        }}
      />
      <div
        className="ambient-orb absolute right-[8%] top-[22rem] h-56 w-56 bg-[rgba(205,211,222,0.08)]"
        style={{
          transform:
            "translate3d(calc(var(--pointer-x) * 14px), calc(var(--pointer-y) * 18px), 0)",
        }}
      />

      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <HeroScene mobile={isMobile} />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.1),transparent_30%),linear-gradient(180deg,rgba(0,0,0,0.06)_0%,rgba(5,5,5,0.34)_50%,rgba(5,5,5,0.95)_100%)]" />
        <div className="absolute inset-0 construction-grid opacity-[0.12]" />
        <div className="beam absolute inset-y-0 left-[58%] w-[24rem] bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.16),transparent)] blur-3xl" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 pb-8 pt-28 md:px-10 md:pb-12 md:pt-36">
          <div className="max-w-5xl space-y-8 pt-10 md:pt-24">
            <div className="enter-rise flex items-center gap-4" style={{ animationDelay: "0.12s" }}>
              <span className="h-px w-16 bg-[linear-gradient(90deg,rgba(212,175,55,0),rgba(212,175,55,0.86),rgba(212,175,55,0))]" />
              <p className="headline-display text-xs tracking-[0.7em] text-[var(--color-gold-soft)]">
                Billion-scale construction intelligence
              </p>
            </div>

            <div className="space-y-2">
              {heroLines.map((line, index) => (
                <div key={line} className="overflow-hidden">
                  <span
                    className="enter-rise headline-display block text-[clamp(4rem,10vw,8.5rem)] font-semibold leading-[0.86] tracking-[0.08em]"
                    style={{ animationDelay: `${0.18 + index * 0.12}s` }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            <p
              className="enter-rise max-w-2xl text-base leading-8 text-white/68 md:text-xl"
              style={{ animationDelay: "0.58s" }}
            >
              Krishna BuildX fuses engineering rigor, construction automation, and luxury-grade
              execution to deliver residential, commercial, and infrastructure assets that define
              cities rather than follow them.
            </p>

            <div className="enter-rise flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "0.7s" }}>
              <GlowLink href="/contact">Start Your Project</GlowLink>
              <GlowLink href="/projects" variant="ghost">
                View Signature Projects
              </GlowLink>
            </div>
          </div>

          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div
              className="enter-rise max-w-md border-l border-[rgba(212,175,55,0.3)] pl-5"
              style={{ animationDelay: "0.84s" }}
            >
              <p className="headline-display text-xs tracking-[0.55em] text-white/38">
                Live build choreography
              </p>
              <p className="mt-3 text-sm leading-7 text-white/58">
                Animated steel frames, rising structures, and crane movement set the tone for a
                construction partner built around forward motion.
              </p>
            </div>

            <div className="flex items-center gap-4 self-start md:self-auto">
              <span className="headline-display text-[0.7rem] tracking-[0.48em] text-white/38">
                Scroll
              </span>
              <span className="scroll-hint flex h-14 w-8 items-start justify-center rounded-full border border-white/12 p-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-gold)]" />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(212,175,55,0.08),transparent_24%),radial-gradient(circle_at_80%_12%,rgba(205,211,222,0.08),transparent_20%)]" />
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <p
              data-reveal
              className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]"
            >
              Intro / Vision
            </p>
            <h2
              data-reveal
              className="headline-display text-[clamp(3rem,7vw,6.6rem)] font-semibold leading-[0.9] tracking-[0.08em]"
            >
              Engineering Tomorrow
            </h2>
            <p data-reveal className="max-w-2xl text-lg leading-8 text-white/66">
              Krishna BuildX is designed like an operating system for modern construction: elegant
              on the surface, deeply controlled beneath it, and obsessed with performance in the
              field.
            </p>
          </div>

          <div className="relative min-h-[28rem]">
            <div className="blueprint-lines absolute inset-0 opacity-55" />
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(212,175,55,0.18)]" />
            <div className="pulse-ring absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(212,175,55,0.22)]" />
            <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="absolute inset-x-14 top-[22%] h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)]" />
            <div className="absolute inset-y-16 left-[26%] w-px bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.32),transparent)]" />
            <div className="absolute left-[10%] top-[16%] max-w-[11rem]">
              <p className="headline-display text-xs tracking-[0.34em] text-white/42">
                AI controlled delivery
              </p>
            </div>
            <div className="absolute right-[6%] top-[32%] max-w-[12rem]">
              <p className="headline-display text-xs tracking-[0.34em] text-white/42">
                Steel, concrete, and systems in one sequence
              </p>
            </div>
            <div className="absolute bottom-[22%] left-[16%] max-w-[12rem]">
              <p className="headline-display text-xs tracking-[0.34em] text-white/42">
                Luxury finish language backed by field discipline
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        {services.map((service) => (
          <ServiceStory key={service.id} service={service} />
        ))}
      </div>

      <section id="projects" className="relative hidden md:block">
        <div className="mx-auto max-w-7xl px-10 pb-8 pt-24">
          <p className="headline-display text-xs tracking-[0.56em] text-[var(--color-gold-soft)]">
            Projects Showcase
          </p>
          <h2 className="headline-display mt-4 text-5xl tracking-[0.1em] text-white">
            Cinematic transformations
          </h2>
        </div>

        {projects.map((project) => (
          <div key={project.name} className="relative h-[130vh]">
            <article className="sticky top-0 h-screen overflow-hidden px-10 pb-16 pt-32">
              <div className={`absolute inset-0 ${project.afterClass}`} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.06),rgba(5,5,5,0.82))]" />
              <div className="absolute inset-y-0 left-0 w-[42%] overflow-hidden border-r border-white/10">
                <div className={`absolute inset-0 ${project.beforeClass} opacity-90`} />
                <div className="absolute bottom-12 left-10">
                  <p className="headline-display text-xs tracking-[0.48em] text-white/34">Before</p>
                  <p className="mt-3 max-w-[12rem] text-sm leading-6 text-white/58">
                    {project.beforeLabel}
                  </p>
                </div>
              </div>
              <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden">
                <div className={`absolute inset-0 ${project.afterClass}`} />
                <div className="absolute bottom-12 left-10">
                  <p className="headline-display text-xs tracking-[0.48em] text-[var(--color-gold-soft)]">
                    After
                  </p>
                  <p className="mt-3 max-w-[16rem] text-sm leading-6 text-white/72">
                    {project.afterLabel}
                  </p>
                </div>
              </div>
              <div className="absolute left-[42%] top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.5),transparent)]" />
              <div className="absolute left-[42%] top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(212,175,55,0.4)] bg-black/20 backdrop-blur-md" />

              <div className="relative z-10 flex h-full items-end">
                <div className="grid max-w-3xl gap-6">
                  <p className="headline-display text-xs tracking-[0.56em] text-[var(--color-gold-soft)]">
                    {project.region} / {project.type}
                  </p>
                  <h3 className="headline-display text-[clamp(3rem,6vw,6rem)] leading-[0.88] tracking-[0.08em]">
                    {project.name}
                  </h3>
                  <p className="max-w-2xl text-lg leading-8 text-white/66">
                    {project.description}
                  </p>
                  <p className="headline-display max-w-2xl text-sm tracking-[0.28em] text-white/74">
                    {project.metric}
                  </p>
                </div>
              </div>
            </article>
          </div>
        ))}
      </section>

      <section className="relative space-y-16 px-6 py-24 md:hidden">
        <div>
          <p className="headline-display text-xs tracking-[0.56em] text-[var(--color-gold-soft)]">
            Projects Showcase
          </p>
          <h2 className="headline-display mt-4 text-4xl tracking-[0.1em]">
            Cinematic transformations
          </h2>
        </div>

        {projects.map((project) => (
          <article key={project.name} className="relative overflow-hidden border-t border-white/10 pt-8">
            <div className={`absolute inset-0 ${project.afterClass} opacity-72`} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.15),rgba(5,5,5,0.92))]" />
            <div className="relative z-10 space-y-6 py-16">
              <p className="headline-display text-xs tracking-[0.5em] text-[var(--color-gold-soft)]">
                {project.region} / {project.type}
              </p>
              <h3 className="headline-display text-4xl tracking-[0.08em]">{project.name}</h3>
              <p className="text-base leading-8 text-white/66">{project.description}</p>
              <div className="grid gap-4 border-t border-white/10 pt-6 text-sm uppercase tracking-[0.25em] text-white/62">
                <p>Before / {project.beforeLabel}</p>
                <p>After / {project.afterLabel}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section
        id="technology"
        className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(157,181,216,0.1),transparent_22%),radial-gradient(circle_at_78%_24%,rgba(212,175,55,0.08),transparent_20%)]" />
        <div className="blueprint-lines absolute inset-0 opacity-30" />
        <div className="scanline absolute inset-x-0 top-0 h-40 opacity-30" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            <p
              data-reveal
              className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]"
            >
              Technology Layer
            </p>
            <h2
              data-reveal
              className="headline-display text-[clamp(3rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[0.08em]"
            >
              Construction intelligence at field speed
            </h2>
            <p data-reveal className="max-w-2xl text-lg leading-8 text-white/66">
              The BuildX stack blends AI scheduling, digital twin visibility, automation-ready
              workflows, and procurement control so complex projects move with certainty.
            </p>
          </div>

          <div className="grid gap-8">
            {technologies.map((item) => (
              <div key={item.id} data-reveal className="border-t border-white/10 pt-6">
                <p className="headline-display text-xl tracking-[0.22em] text-white/84">
                  {item.title}
                </p>
                <p className="mt-3 max-w-xl text-base leading-7 text-white/58">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="relative px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl border-y border-white/10 py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <p className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
                Trust / Performance
              </p>
              <h2 className="headline-display text-4xl tracking-[0.1em] md:text-5xl">
                Confidence built into every phase
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/62">
              The numbers are designed to move like the projects themselves: steadily, visibly, and
              with zero filler.
            </p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p
                  data-counter-target={stat.value}
                  data-decimals={stat.decimals ?? 0}
                  data-suffix={stat.suffix}
                  className="headline-display text-[clamp(3.4rem,6vw,5.8rem)] font-semibold leading-none tracking-[0.08em]"
                >
                  0
                </p>
                <p className="mt-4 max-w-[13rem] text-sm uppercase tracking-[0.24em] text-white/56">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-6 pb-24 pt-10 md:px-10 md:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(212,175,55,0.08),transparent_22%),radial-gradient(circle_at_80%_32%,rgba(205,211,222,0.08),transparent_18%)]" />
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="space-y-8">
            <p className="headline-display text-xs tracking-[0.64em] text-[var(--color-gold-soft)]">
              Start Your Project
            </p>
            <h2 className="headline-display text-[clamp(3rem,6vw,6.4rem)] font-semibold leading-[0.9] tracking-[0.08em]">
              Ready to shape the next landmark?
            </h2>
            <p className="max-w-xl text-lg leading-8 text-white/66">
              Bring us the vision, the land, or the ambition. Krishna BuildX turns complex briefs
              into engineered momentum.
            </p>
            <GlowLink href="/contact">Open Client Intake</GlowLink>
          </div>

          <div className="relative overflow-hidden rounded-[2.25rem] border border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-6 py-8 backdrop-blur-xl md:px-10 md:py-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_26%)]" />
            <div className="absolute inset-0 construction-grid opacity-[0.14]" />
            <form className="relative z-10 grid gap-8">
              <div className="grid gap-8 md:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input className="input-underline" placeholder="Name" />
                </label>
                <label className="block">
                  <span className="sr-only">Company</span>
                  <input className="input-underline" placeholder="Company" />
                </label>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Email</span>
                  <input className="input-underline" type="email" placeholder="Email" />
                </label>
                <label className="block">
                  <span className="sr-only">Project Type</span>
                  <input className="input-underline" placeholder="Project Type" />
                </label>
              </div>
              <label className="block">
                <span className="sr-only">Project Vision</span>
                <textarea
                  className="input-underline min-h-28 resize-none"
                  placeholder="Project Vision"
                />
              </label>

              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <p className="max-w-md text-sm leading-7 text-white/54">
                  We typically respond with an executive introduction and next-step framework within
                  one business day.
                </p>
                <button
                  type="button"
                  data-cursor="interactive"
                  className="metallic-sheen relative inline-flex w-fit items-center justify-center overflow-hidden rounded-full border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(120deg,rgba(212,175,55,0.24),rgba(255,255,255,0.08))] px-6 py-3 text-sm uppercase tracking-[0.34em] text-white"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
