"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Editorial surface card with soft multi-layered depth, gentle pointer-tracking
 * sheen, and fluid hover elevation.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-stone/90 bg-card/95 backdrop-blur-xs shadow-[0_4px_24px_-10px_rgba(48,36,24,0.07)] transition-[border-color,box-shadow] duration-300 hover:border-warm/60 hover:shadow-[0_18px_40px_-16px_rgba(48,36,24,0.13)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: coords.active
            ? `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(184, 132, 84, 0.095), rgba(92, 133, 128, 0.05) 45%, transparent 72%)`
            : undefined,
        }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
