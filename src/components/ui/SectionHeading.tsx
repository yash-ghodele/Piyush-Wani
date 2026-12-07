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
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-dark mb-3">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="font-serif text-[1.75rem] sm:text-4xl tracking-tight text-navy leading-[1.2] sm:leading-[1.18]">
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground prose-measure">
          {description}
        </p>
      ) : null}
    </div>
  );
}
