"use client";

import { useEffect, useRef, useState } from "react";

type ScrollDirection = "down" | "up" | "idle";

type ThumbState = {
  top: number;
  height: number;
  canScroll: boolean;
};

const MIN_THUMB = 44;

function measureThumb(): ThumbState {
  const view = window.innerHeight;
  const total = document.documentElement.scrollHeight;
  const maxScroll = Math.max(0, total - view);
  const height = Math.max(MIN_THUMB, (view / Math.max(total, 1)) * view);
  const top =
    maxScroll > 0 ? (window.scrollY / maxScroll) * Math.max(0, view - height) : 0;

  return {
    top,
    height,
    canScroll: maxScroll > 8,
  };
}

export default function DirectionalScrollbar() {
  const [thumb, setThumb] = useState<ThumbState>({
    top: 0,
    height: MIN_THUMB,
    canScroll: false,
  });
  const [direction, setDirection] = useState<ScrollDirection>("idle");
  const [active, setActive] = useState(false);
  const lastY = useRef(0);
  const idleTimer = useRef<number | null>(null);
  const dragging = useRef(false);
  const dragOffset = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    setThumb(measureThumb());

    const clearIdle = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };

    const scheduleIdle = () => {
      clearIdle();
      idleTimer.current = window.setTimeout(() => {
        if (!dragging.current) {
          setActive(false);
          setDirection("idle");
          document.documentElement.dataset.scrollDir = "idle";
        }
      }, 780);
    };

    const sync = (fromScroll: boolean) => {
      const next = measureThumb();
      setThumb(next);

      if (!fromScroll) return;

      const currentY = window.scrollY;
      const delta = currentY - lastY.current;
      lastY.current = currentY;

      if (Math.abs(delta) < 1 || !next.canScroll) return;

      const nextDir: ScrollDirection = delta > 0 ? "down" : "up";
      setDirection(nextDir);
      setActive(true);
      document.documentElement.dataset.scrollDir = nextDir;
      scheduleIdle();
    };

    const onScroll = () => sync(true);
    const onResize = () => sync(false);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    const observer = new ResizeObserver(onResize);
    observer.observe(document.documentElement);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      observer.disconnect();
      clearIdle();
      delete document.documentElement.dataset.scrollDir;
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging.current) return;
      const view = window.innerHeight;
      const total = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, total - view);
      const height = Math.max(MIN_THUMB, (view / Math.max(total, 1)) * view);
      const track = Math.max(1, view - height);
      const top = Math.min(track, Math.max(0, event.clientY - dragOffset.current));
      window.scrollTo({ top: (top / track) * maxScroll });
    };

    const stopDrag = () => {
      dragging.current = false;
      document.body.classList.remove("is-scrollbar-dragging");
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
    };
  }, []);

  if (!thumb.canScroll) return null;

  return (
    <div
      className={`site-scrollbar ${active ? "is-active" : ""} ${
        direction === "up" ? "is-up" : direction === "down" ? "is-down" : ""
      }`}
      aria-hidden="true"
    >
      <div className="site-scrollbar-track">
        <button
          type="button"
          tabIndex={-1}
          className="site-scrollbar-thumb"
          style={{
            height: `${thumb.height}px`,
            transform: `translate3d(0, ${thumb.top}px, 0)`,
          }}
          onPointerDown={(event) => {
            event.preventDefault();
            dragging.current = true;
            dragOffset.current = event.clientY - thumb.top;
            document.body.classList.add("is-scrollbar-dragging");
            setActive(true);
            (event.currentTarget as HTMLButtonElement).setPointerCapture(
              event.pointerId
            );
          }}
        />
      </div>
    </div>
  );
}
