"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";

type GlowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

export function GlowLink({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: GlowLinkProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) / 9;
    const y = (event.clientY - bounds.top - bounds.height / 2) / 9;

    if (wrapperRef.current) {
      wrapperRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  };

  const reset = () => {
    if (wrapperRef.current) {
      wrapperRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const baseClasses =
    variant === "primary"
      ? "border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(120deg,rgba(212,175,55,0.2),rgba(255,255,255,0.08))] text-white shadow-[0_18px_60px_rgba(212,175,55,0.12)]"
      : "border border-white/12 bg-white/[0.03] text-white/86";

  return (
    <div
      ref={wrapperRef}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`inline-flex transition-transform duration-300 ease-out ${className}`}
    >
      <Link
        href={href}
        onClick={onClick}
        data-cursor="interactive"
        className={`group metallic-sheen relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3 text-sm uppercase tracking-[0.34em] transition-colors duration-500 ${baseClasses}`}
      >
        <span className="relative z-10">{children}</span>
        <span className="relative z-10 text-white/45">/</span>
      </Link>
    </div>
  );
}
