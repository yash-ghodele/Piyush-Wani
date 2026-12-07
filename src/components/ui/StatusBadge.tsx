"use client";

import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  label: string;
  tone?: "neutral" | "accent" | "navy";
  icon?: ReactNode;
  pulse?: boolean;
  className?: string;
};

export function StatusBadge({
  label,
  tone = "neutral",
  icon,
  pulse = false,
  className,
}: StatusBadgeProps) {
  const variant = {
    neutral: "secondary",
    accent: "accent",
    navy: "default",
  }[tone] as "secondary" | "accent" | "default";

  return (
    <Badge variant={variant} className={cn("gap-2", className)}>
      {pulse ? (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-dark" />
        </span>
      ) : null}
      {icon}
      <span>{label}</span>
    </Badge>
  );
}
