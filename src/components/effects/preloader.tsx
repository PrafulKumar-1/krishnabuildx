"use client";

import { useEffect, useState } from "react";
import { KBMark } from "@/components/branding/kb-mark";

type PreloaderProps = {
  visible: boolean;
};

const bars = [0.48, 0.8, 0.62, 0.92, 0.68, 0.84];

export function Preloader({ visible }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (visible) {
      return;
    }

    const timer = window.setTimeout(() => setMounted(false), 700);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 2200;

    const update = (time: number) => {
      const elapsed = Math.min(1, (time - startedAt) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));

      if (elapsed < 1) {
        frame = window.requestAnimationFrame(update);
      }
    };

    frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, [visible]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[70] overflow-hidden bg-[radial-gradient(circle_at_top,#2a2415_0%,#0b0b0b_42%,#040404_100%)] transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="absolute inset-0 construction-grid opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.16),transparent_35%)]" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="flex items-end gap-2">
          {bars.map((scale, index) => (
            <span
              key={index}
              className="origin-bottom rounded-full bg-[linear-gradient(180deg,rgba(255,244,201,1),rgba(212,175,55,0.08))]"
              style={{
                width: "0.46rem",
                height: `${110 + index * 8}px`,
                animation: "towerPulse 1.9s ease-in-out infinite",
                animationDelay: `${index * 0.08}s`,
                transform: `scaleY(${scale})`,
              }}
            />
          ))}
        </div>

        <div className="relative enter-rise" style={{ animationDelay: "0.12s" }}>
          <KBMark className="h-20 w-20 drop-shadow-[0_0_32px_rgba(212,175,55,0.35)]" />
        </div>

        <div className="space-y-3">
          <p className="headline-display text-xs tracking-[0.7em] text-[var(--color-gold-soft)]">
            Krishna BuildX
          </p>
          <p className="max-w-xl text-sm uppercase tracking-[0.34em] text-white/56 md:text-base">
            Assembling future-ready infrastructure
          </p>
        </div>

        <div className="w-full max-w-md space-y-3">
          <div className="h-px w-full overflow-hidden bg-white/12">
            <div
              className="h-full bg-[linear-gradient(90deg,rgba(255,244,201,0),rgba(212,175,55,1),rgba(255,244,201,0.2))] transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.42em] text-white/46">
            <span>Load Sequence</span>
            <span>{progress.toString().padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
