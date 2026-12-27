"use client";

import { useEffect, useRef, useState } from "react";

export type RevealWord = {
  text: string;
  className?: string;
};

export default function RevealWords({
  words,
  as: Tag = "h1",
  className = "",
}: {
  words: RevealWord[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement | HTMLParagraphElement | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      setVisible(true);
      return;
    }

    setReady(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`${className} ${ready ? (visible ? "words-visible" : "words-pending") : ""}`}
    >
      {words.map((word, index) => (
        <span key={`${word.text}-${index}`}>
          <span
            className={`reveal-word ${word.className || ""}`}
            style={{ transitionDelay: `${index * 55}ms` }}
          >
            {word.text}
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
