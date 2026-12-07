"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type AmbientGlowProps = {
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Ultra-soft atmospheric gradient washes combining warm sunlit amber-sand and
 * muted teal to add warmth and depth without visual noise.
 */
export function AmbientGlow({
  variant = "light",
  className,
}: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <motion.div
        animate={{
          x: [0, 22, -12, 0],
          y: [0, -16, 14, 0],
          scale: [1, 1.06, 0.97, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute -top-28 right-[8%] h-80 w-80 rounded-full blur-3xl sm:h-[26rem] sm:w-[26rem]",
          variant === "dark" ? "bg-warm/18" : "bg-warm/16"
        )}
      />

      <motion.div
        animate={{
          x: [0, -18, 14, 0],
          y: [0, 18, -10, 0],
          scale: [1, 0.96, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute -bottom-32 left-[4%] h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96",
          variant === "dark" ? "bg-teal/15" : "bg-teal/12"
        )}
      />
    </div>
  );
}
