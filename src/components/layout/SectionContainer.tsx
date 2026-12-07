import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionContainerProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "ivory" | "white" | "quiet" | "navy";
  bordered?: boolean;
};

export function SectionContainer({
  id,
  children,
  className,
  surface = "ivory",
  bordered = true,
}: SectionContainerProps) {
  const surfaceClasses = {
    ivory: "bg-ivory text-charcoal",
    white: "bg-card text-charcoal",
    quiet: "bg-quiet/65 text-charcoal",
    navy: "bg-navy text-ivory",
  }[surface];

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-16 py-9 sm:py-12",
        bordered && "border-t border-stone",
        surfaceClasses,
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-8">{children}</div>
    </section>
  );
}
