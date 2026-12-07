"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Milestone } from "@/types/portfolio";
import { MilestoneItem } from "@/components/cards/MilestoneItem";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "summit-conference" | "training" | "volunteering";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "summit-conference", label: "Summits & Conferences" },
  { key: "training", label: "Training" },
  { key: "volunteering", label: "Volunteering" },
];

function matchesFilter(item: Milestone, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "summit-conference") {
    return item.category === "summit" || item.category === "conference";
  }
  if (filter === "training") {
    return item.category === "certification" || item.category === "other";
  }
  return item.category === "volunteering";
}

type InteractiveMilestoneTimelineProps = {
  items: Milestone[];
};

export function InteractiveMilestoneTimeline({
  items,
}: InteractiveMilestoneTimelineProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredItems = items.filter((item) =>
    matchesFilter(item, activeFilter)
  );

  return (
    <div className="mt-5">
      <Tabs
        value={activeFilter}
        onValueChange={(value) => setActiveFilter(value as FilterKey)}
      >
        <TabsList aria-label="Filter milestones by category">
          {FILTERS.map((tab) => {
            const count = items.filter((i) => matchesFilter(i, tab.key)).length;
            const isSelected = activeFilter === tab.key;
            return (
              <TabsTrigger key={tab.key} value={tab.key}>
                {isSelected ? (
                  <motion.span
                    layoutId="milestone-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-primary"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={cn(
                    "relative z-10 text-[11px]",
                    isSelected ? "text-stone" : "text-muted-foreground"
                  )}
                >
                  {count}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      <div className="relative mt-5">
        {/* Continuous vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-5 left-[6.5px] top-2.5 w-px bg-border"
        />

        <ul className="space-y-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item, idx) => (
              <MilestoneItem key={item.id} item={item} index={idx} />
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
