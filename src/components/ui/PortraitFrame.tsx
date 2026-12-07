"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScientificReticle } from "@/components/ui/ScientificReticle";

type PortraitFrameProps = {
  src?: string;
  alt?: string;
  monogram: string;
  fullName: string;
  descriptor: string;
  institution: string;
  degree: string;
  period: string;
  className?: string;
};

/**
 * Displays an approved portrait photograph when available, or falls back to a
 * glassmorphic Scientific Editorial dossier frame with visible orbital motion,
 * floating monogram, and subtle glass tilt.
 */
export function PortraitFrame({
  src,
  alt,
  monogram,
  fullName,
  descriptor,
  institution,
  degree,
  period,
  className,
}: PortraitFrameProps) {
  const cardRef = useRef<HTMLElement>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 140, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 140, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 5);
    tiltY.set((px - 0.5) * 5);
  }

  function handleMouseLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  if (src) {
    return (
      <motion.figure
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/60 bg-white/18 p-3 shadow-[0_18px_50px_-14px_rgba(20,43,58,0.16),inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-inset ring-white/40 backdrop-blur-[8px] backdrop-saturate-150",
          className
        )}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-quiet">
          <Image
            src={src}
            alt={alt || fullName}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover"
            priority
          />
        </div>
        <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>{fullName}</span>
          <span>{period}</span>
        </figcaption>
      </motion.figure>
    );
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.aside
        ref={cardRef}
        aria-label="Academic profile card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothTiltX,
          rotateY: smoothTiltY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/65 bg-ivory/25 p-5 sm:p-6 shadow-[0_18px_50px_-14px_rgba(48,36,24,0.14),inset_0_1px_0_rgba(255,252,245,0.75)] ring-1 ring-inset ring-white/45 backdrop-blur-[8px] backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 hover:border-white/85 hover:bg-ivory/35 hover:shadow-[0_24px_60px_-14px_rgba(48,36,24,0.2),inset_0_1px_0_rgba(255,252,245,0.88)]",
          className
        )}
      >
        {/* Subtle diagonal glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/28 via-transparent to-ivory/15"
        />

        {/* Soft warm ambient shimmer pulse inside glass */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.35, 0.72, 0.35],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-warm/15 blur-2xl sm:-right-12 sm:-top-12 sm:h-56 sm:w-56"
        />

        {/* Animated Scientific Editorial reticle */}
        <ScientificReticle className="absolute -right-8 -top-8 h-56 w-56 sm:-right-12 sm:-top-12 sm:h-76 sm:w-76" />

        <div className="relative flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-4">
            <motion.div
              animate={{
                y: [0, -5, 0],
                boxShadow: [
                  "0 6px 18px -6px rgba(20,43,58,0.12), inset 0 1px 0 rgba(255,255,255,0.75)",
                  "0 14px 26px -8px rgba(54,91,87,0.24), inset 0 1px 0 rgba(255,255,255,0.9)",
                  "0 6px 18px -6px rgba(20,43,58,0.12), inset 0 1px 0 rgba(255,255,255,0.75)",
                ],
              }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/75 bg-white/40 font-serif text-xl font-semibold tracking-tight text-navy backdrop-blur-md"
            >
              {monogram}
            </motion.div>
            <span className="rounded-md border border-white/65 bg-white/35 px-2.5 py-0.5 font-mono text-[11px] text-navy backdrop-blur-sm">
              {period}
            </span>
          </div>

          <div>
            <p className="font-serif text-2xl leading-snug text-navy">
              {fullName}
            </p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-teal-dark">
              {descriptor}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-3 border-t border-navy/12 pt-5 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Program
              </dt>
              <dd className="mt-0.5 font-medium text-navy">{degree}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Institution
              </dt>
              <dd className="mt-0.5 text-charcoal">{institution}</dd>
            </div>
          </dl>
        </div>
      </motion.aside>
    </div>
  );
}
