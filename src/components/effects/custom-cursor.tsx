"use client";

import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-is-mobile";

export function CustomCursor() {
  const isMobile = useIsMobile(1024);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile || !window.matchMedia("(pointer: fine)").matches) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let active = false;
    let pressed = false;
    let visible = false;
    let frame = 0;

    const updateTransforms = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;

      const ringScale = !visible ? 0 : pressed ? 0.72 : active ? 1.7 : 1;
      const glowScale = !visible ? 0 : active ? 2.5 : 1.1;
      const dotScale = visible ? 1 : 0;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${glowScale})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      frame = window.requestAnimationFrame(updateTransforms);
    };

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      visible = true;
    };

    const onOver = (event: Event) => {
      const node = event.target as HTMLElement | null;
      active = Boolean(node?.closest("a, button, [data-cursor='interactive']"));
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
    };

    frame = window.requestAnimationFrame(updateTransforms);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
    };
  }, [isMobile]);

  if (isMobile) {
    return null;
  }

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[80] h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.25),rgba(212,175,55,0.02)_62%,transparent_75%)] blur-md"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[81] h-10 w-10 rounded-full border border-[rgba(212,175,55,0.65)] bg-[rgba(255,255,255,0.02)] shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[82] h-1.5 w-1.5 rounded-full bg-[var(--color-gold-soft)]"
      />
    </>
  );
}
