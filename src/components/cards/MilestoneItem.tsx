"use client";

import { motion } from "framer-motion";
import type { Milestone } from "@/types/portfolio";
import { StatusBadge } from "@/components/ui/StatusBadge";

type MilestoneItemProps = {
  item: Milestone;
  index: number;
};

export function MilestoneItem({ item, index }: MilestoneItemProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.3,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative pl-6 sm:pl-9"
    >
      {/* Precision timeline node with soft warm hover halo */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-stone bg-card transition-all duration-300 group-hover:border-warm group-hover:shadow-[0_0_0_5px_rgba(184,132,84,0.16)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-teal-dark transition-transform duration-300 group-hover:scale-125" />
      </span>

      <div className="mx-0 grid gap-2 rounded-xl border border-transparent px-2.5 py-1.5 transition-all duration-300 group-hover:border-stone/70 group-hover:bg-ivory/80 group-hover:shadow-[0_4px_20px_-10px_rgba(48,36,24,0.07)] sm:-mx-4 sm:grid-cols-12 sm:gap-5 sm:px-4 sm:py-2">
        <div className="sm:col-span-4 lg:col-span-3">
          <StatusBadge label={item.participationType} tone="neutral" />
          {item.date ? (
            <p className="mt-1.5 font-mono text-xs text-muted-foreground">{item.date}</p>
          ) : null}
        </div>

        <div className="sm:col-span-8 lg:col-span-9">
          <h3 className="font-serif text-lg sm:text-[1.15rem] leading-snug text-navy">
            {item.title}
          </h3>
          {item.organization ? (
            <p className="mt-0.5 font-mono text-[11px] text-teal-dark sm:text-xs">
              {item.organization}
            </p>
          ) : null}
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal prose-measure">
            {item.description}
          </p>
        </div>
      </div>
    </motion.li>
  );
}
