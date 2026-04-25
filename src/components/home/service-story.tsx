import { services } from "@/data/site";

type ServiceStoryProps = {
  service: (typeof services)[number];
};

export function ServiceStory({ service }: ServiceStoryProps) {
  return (
    <section
      id={service.id}
      data-service-panel
      className="relative min-h-[110vh] overflow-hidden px-6 py-24 md:px-10"
    >
      <div className="absolute inset-0">
        <div
          data-service-visual
          className={`absolute inset-0 bg-gradient-to-br ${service.glow}`}
        />
        <div className="absolute inset-0 construction-grid opacity-[0.2]" />
        <div className="absolute inset-x-[12%] top-8 h-px bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.38),transparent)]" />
        <div className="absolute inset-y-[14%] right-[12%] w-px bg-[linear-gradient(180deg,transparent,rgba(205,211,222,0.22),transparent)]" />
      </div>

      <div className="relative mx-auto flex min-h-[110vh] max-w-7xl items-center">
        <div className="grid gap-16 lg:grid-cols-[0.2fr_0.8fr] lg:items-end">
          <div className="headline-display text-7xl font-semibold tracking-[0.22em] text-white/10 md:text-[7rem]">
            {service.index}
          </div>

          <div className="max-w-3xl space-y-10">
            <div className="space-y-5">
              <p
                data-reveal
                className="headline-display text-xs tracking-[0.58em] text-[var(--color-gold-soft)]"
              >
                {service.eyebrow}
              </p>
              <h2
                data-reveal
                className="headline-display max-w-4xl text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[0.08em]"
              >
                {service.title}
              </h2>
              <p
                data-reveal
                className="max-w-2xl text-base leading-8 text-white/66 md:text-lg"
              >
                {service.description}
              </p>
            </div>

            <div
              data-reveal
              className="grid gap-6 border-t border-white/10 pt-6 md:grid-cols-3"
            >
              {service.metrics.map((metric) => (
                <p
                  key={metric}
                  className="headline-display text-sm tracking-[0.24em] text-white/72"
                >
                  {metric}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
