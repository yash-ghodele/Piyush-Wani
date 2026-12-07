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
    white: "bg-white text-charcoal",
    quiet: "bg-quiet/60 text-charcoal",
    navy: "bg-navy text-ivory",
  }[surface];

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-12 sm:py-20",
        bordered && "border-t border-stone",
        surfaceClasses,
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-8">{children}</div>
    </section>
  );
}
