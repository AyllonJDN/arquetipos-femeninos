"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

/** Tarjeta cuyo brillo interior sigue al cursor. */
export default function GlowCard({ children, className = "", tone = "light" }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`glow-card ${tone === "dark" ? "glow-dark" : "glow-light"} ${className}`}
    >
      {children}
    </div>
  );
}
