"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ScientificReticleProps = {
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Animated Scientific Editorial SVG reticle: concentric precision rings,
 * gentle orbital motion, and subtle molecular-lattice node pulses.
 */
export function ScientificReticle({
  className,
  variant = "light",
}: ScientificReticleProps) {
  const strokeColor =
    variant === "dark" ? "text-ivory/15" : "text-stone/80";
  const accentColor =
    variant === "dark" ? "text-teal/45" : "text-teal/55";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <svg viewBox="0 0 360 360" className="h-full w-full" fill="none">
        {/* Outer rotating precision ring */}
        <motion.g
          style={{ transformOrigin: "180px 180px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          className={strokeColor}
        >
          <circle
            cx="180"
            cy="180"
            r="148"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <circle cx="180" cy="32" r="3" fill="currentColor" className={accentColor} />
          <circle cx="328" cy="180" r="2.5" fill="currentColor" />
        </motion.g>

        {/* Counter-rotating inner orbital */}
        <motion.g
          style={{ transformOrigin: "180px 180px" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className={strokeColor}
        >
          <circle
            cx="180"
            cy="180"
            r="106"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="180"
            cy="74"
            r="3.5"
            fill="currentColor"
            className={accentColor}
          />
          <circle cx="88" cy="233" r="2.5" fill="currentColor" />
        </motion.g>

        {/* Static editorial coordinate crosshairs */}
        <g className={strokeColor}>
          <circle
            cx="180"
            cy="180"
            r="64"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <line x1="20" y1="180" x2="340" y2="180" stroke="currentColor" strokeWidth="0.75" />
          <line x1="180" y1="20" x2="180" y2="340" stroke="currentColor" strokeWidth="0.75" />
        </g>

        {/* Subtle breathing center node */}
        <motion.circle
          cx="180"
          cy="180"
          r="5"
          className={accentColor}
          fill="currentColor"
          animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "180px 180px" }}
        />
      </svg>
    </div>
  );
}
