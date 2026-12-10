"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight GPU-composited custom mouse cursor.
 * Automatically disabled on touch devices, coarse pointers, and reduced-motion preferences
 * so mobile performance and native scrolling remain completely untouched.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const interactiveSelector = 'a, button, input, select, textarea, [role="button"], [data-cursor="pointer"]';

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
      const target = e.target as HTMLElement | null;
      targetScale = target?.closest(interactiveSelector) ? 1.75 : 1;
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const onDown = () => {
      targetScale = 0.85;
    };

    const onUp = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      targetScale = target?.closest(interactiveSelector) ? 1.75 : 1;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      scale += (targetScale - scale) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border border-blue-600/45 bg-blue-500/[0.04] transition-opacity duration-200"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-blue-600 shadow-sm shadow-blue-600/40 transition-opacity duration-150"
      />
    </div>
  );
}
