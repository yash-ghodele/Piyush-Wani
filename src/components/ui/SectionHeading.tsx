import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-dark mb-2">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="font-serif text-2xl sm:text-[2rem] tracking-tight text-navy leading-[1.2]">
        {title}
      </Heading>
      {description ? (
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground prose-measure">
          {description}
        </p>
      ) : null}
    </div>
  );
}
