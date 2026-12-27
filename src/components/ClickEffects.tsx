"use client";

import { useEffect } from "react";

export default function ClickEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        "a, button, summary, [data-press]"
      ) as HTMLElement | null;
      if (!target || target.hasAttribute("disabled")) return;

      target.classList.add("is-pressed");
      window.setTimeout(() => target.classList.remove("is-pressed"), 180);

      if (target.classList.contains("btn-glow") || target.classList.contains("btn-option")) {
        target.classList.remove("is-clicked");
        void target.offsetWidth;
        target.classList.add("is-clicked");
        window.setTimeout(() => target.classList.remove("is-clicked"), 420);
      }

      if (
        target.tagName !== "BUTTON" &&
        !target.classList.contains("btn-glow") &&
        !target.classList.contains("btn-option")
      ) {
        return;
      }

      const style = window.getComputedStyle(target);
      if (style.position === "static") {
        target.style.position = "relative";
      }
      const previousOverflow = target.style.overflow;
      target.style.overflow = "hidden";

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);

      window.setTimeout(() => {
        ripple.remove();
        target.style.overflow = previousOverflow;
      }, 520);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
