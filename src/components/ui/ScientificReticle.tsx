"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ScientificReticleProps = {
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Animated Scientific Editorial SVG reticle: concentric precision rings,
 * smooth orbital motion, radial sweep arc, and breathing center node.
 */
export function ScientificReticle({
  className,
  variant = "light",
}: ScientificReticleProps) {
  const strokeColor =
    variant === "dark" ? "text-ivory/18" : "text-navy/22";
  const accentColor =
    variant === "dark" ? "text-teal/70" : "text-teal-dark/75";
  const ringAccent =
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
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className={strokeColor}
        >
          <circle
            cx="180"
            cy="180"
            r="148"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="4 8"
          />
          <circle
            cx="180"
            cy="32"
            r="4.5"
            fill="currentColor"
            className={accentColor}
          />
          <circle
            cx="328"
            cy="180"
            r="3.5"
            fill="currentColor"
            className={ringAccent}
          />
        </motion.g>

        {/* Sweeping highlight arc */}
        <motion.g
          style={{ transformOrigin: "180px 180px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className={ringAccent}
        >
          <circle
            cx="180"
            cy="180"
            r="126"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="78 720"
          />
        </motion.g>

        {/* Counter-rotating inner orbital */}
        <motion.g
          style={{ transformOrigin: "180px 180px" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className={strokeColor}
        >
          <circle
            cx="180"
            cy="180"
            r="102"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <circle
            cx="180"
            cy="78"
            r="4.5"
            fill="currentColor"
            className={accentColor}
          />
          <circle
            cx="92"
            cy="231"
            r="3.5"
            fill="currentColor"
            className={ringAccent}
          />
        </motion.g>

        {/* Inner coordinate ring & crosshairs */}
        <g className={strokeColor}>
          <circle
            cx="180"
            cy="180"
            r="60"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <line
            x1="20"
            y1="180"
            x2="340"
            y2="180"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <line
            x1="180"
            y1="20"
            x2="180"
            y2="340"
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </g>

        {/* Breathing center pulse */}
        <motion.circle
          cx="180"
          cy="180"
          r="10"
          className={ringAccent}
          stroke="currentColor"
          strokeWidth="1.2"
          animate={{ scale: [0.8, 1.85, 0.8], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
          style={{ transformOrigin: "180px 180px" }}
        />
        <motion.circle
          cx="180"
          cy="180"
          r="5"
          className={accentColor}
          fill="currentColor"
          animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "180px 180px" }}
        />
      </svg>
    </div>
  );
}
