import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import type { Experience } from "@/types/portfolio";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type ExperienceCardProps = {
  item: Experience;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <SpotlightCard>
      <article className="p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-teal-dark sm:text-xs">
              <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.role}</span>
            </div>
            <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-navy">
              {item.organization}
            </h3>
            {item.location ? (
              <p className="mt-1 flex items-start gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
                <span>{item.location}</span>
              </p>
            ) : null}
          </div>
          <StatusBadge label={item.period} tone="neutral" />
        </div>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal prose-measure">
          {item.description}
        </p>

        <div className="mt-4 border-t border-stone pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Core Areas of Exposure
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {item.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-lg border border-stone bg-ivory px-2.5 py-1 font-mono text-xs text-navy"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <Link
            href={`/experience/${item.slug}`}
            className="group/link inline-flex items-center gap-2 text-sm font-medium text-navy underline decoration-stone underline-offset-4 transition-colors hover:decoration-navy"
          >
            <span>View internship context</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </SpotlightCard>
  );
}
