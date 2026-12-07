"use client";

import Image from "next/image";
import { motion } from "framer-motion";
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
 * restrained Scientific Editorial dossier frame with soft depth and precision rings.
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
  if (src) {
    return (
      <motion.figure
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-stone/90 bg-white/95 p-3 shadow-[0_14px_40px_-16px_rgba(20,43,58,0.14)] backdrop-blur-xs",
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
    <motion.aside
      aria-label="Academic profile card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-stone/90 bg-white/95 p-5 sm:p-8 shadow-[0_14px_42px_-16px_rgba(20,43,58,0.13)] backdrop-blur-xs transition-[border-color,box-shadow] duration-300 hover:border-teal/75 hover:shadow-[0_22px_48px_-16px_rgba(20,43,58,0.18)]",
        className
      )}
    >
      {/* Soft ambient highlight behind reticle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-teal/10 blur-2xl sm:-right-12 sm:-top-12 sm:h-56 sm:w-56"
      />

      {/* Animated Scientific Editorial reticle */}
      <ScientificReticle className="absolute -right-10 -top-10 h-52 w-52 sm:-right-14 sm:-top-14 sm:h-72 sm:w-72" />

      <div className="relative flex flex-col justify-between gap-8">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-dark">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-teal-dark shadow-[0_0_0_3px_rgba(54,91,87,0.15)]"
            />
            Academic Dossier
          </span>
          <span className="rounded-md border border-stone bg-ivory/90 px-2 py-0.5 font-mono text-[11px] text-navy">
            {period}
          </span>
        </div>

        <div className="py-3">
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-16 w-16 items-center justify-center rounded-xl border border-stone bg-ivory font-serif text-2xl font-semibold tracking-tight text-navy shadow-[0_4px_14px_-4px_rgba(20,43,58,0.08)]"
          >
            {monogram}
          </motion.div>
          <p className="mt-5 font-serif text-2xl leading-snug text-navy">
            {fullName}
          </p>
          <p className="mt-2 font-mono text-xs leading-relaxed text-teal-dark">
            {descriptor}
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-3 border-t border-stone pt-5 text-sm">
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
  );
}
