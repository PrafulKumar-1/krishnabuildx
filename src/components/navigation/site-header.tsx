"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { KBMark } from "@/components/branding/kb-mark";
import { GlowLink } from "@/components/shared/glow-link";
import { navLinks } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 md:px-6 ${
            isScrolled
              ? "border-white/8 bg-[rgba(7,7,7,0.86)] backdrop-blur-2xl"
              : "border-white/4 bg-[rgba(7,7,7,0.12)] backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            data-cursor="interactive"
            className="group inline-flex items-center gap-3"
          >
            <KBMark className="h-10 w-10 transition-transform duration-500 group-hover:scale-105" />
            <div className="hidden md:block">
              <p className="headline-display text-sm tracking-[0.38em] text-[var(--color-gold-soft)]">
                Krishna BuildX
              </p>
              <p className="text-[0.66rem] uppercase tracking-[0.44em] text-white/42">
                Infrastructure Luxury
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const isCurrent =
                link.href === pathname ||
                (pathname === "/" && link.href.startsWith("/#"));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor="interactive"
                  className={`headline-display text-xs tracking-[0.3em] transition-colors duration-300 ${
                    isCurrent ? "text-white" : "text-white/58 hover:text-white/88"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <GlowLink href="/contact" variant="ghost">
              Start Project
            </GlowLink>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            data-cursor="interactive"
            onClick={() => setIsOpen((value) => !value)}
            className="headline-display flex items-center gap-2 text-xs tracking-[0.38em] text-white/80 lg:hidden"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
              <span className="space-y-1.5">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-[rgba(4,4,4,0.94)] px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 construction-grid opacity-30" />
        <nav className="relative z-10 flex min-h-full flex-col justify-between">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                data-cursor="interactive"
                className="headline-display block text-4xl tracking-[0.18em] text-white/84"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <GlowLink href="/contact" className="w-fit" onClick={() => setIsOpen(false)}>
            Start Project
          </GlowLink>
        </nav>
      </div>
    </>
  );
}
