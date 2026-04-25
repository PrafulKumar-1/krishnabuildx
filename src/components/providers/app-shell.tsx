"use client";

import { type ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { Preloader } from "@/components/effects/preloader";
import { SiteHeader } from "@/components/navigation/site-header";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setShowPreloader(false),
      prefersReducedMotion ? 1100 : 2500,
    );

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Preloader visible={showPreloader} />
      <CustomCursor />
      <SiteHeader />

      <div key={pathname} className="relative min-h-screen">
        <div
          className="route-sweep pointer-events-none fixed inset-0 z-[45] origin-top bg-[linear-gradient(180deg,rgba(212,175,55,0.2),rgba(10,10,10,1)_35%,rgba(5,5,5,1))]"
        />
        {children}
      </div>
    </>
  );
}
