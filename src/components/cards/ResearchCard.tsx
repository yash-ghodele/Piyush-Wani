import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { ResearchItem } from "@/types/portfolio";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/button";

type ResearchCardProps = {
  item: ResearchItem;
};

export function ResearchCard({ item }: ResearchCardProps) {
  return (
    <SpotlightCard>
      <article className="p-5 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-4 sm:pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:text-xs sm:tracking-[0.16em]">
            <FileText className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>{item.type}</span>
            {item.publisher ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-navy">{item.publisher}</span>
              </>
            ) : null}
          </div>
          <StatusBadge
            label={item.statusLabel}
            tone="accent"
            pulse={item.status === "under-review"}
          />
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-navy">
              {item.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-charcoal prose-measure">
              {item.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button asChild className="group/btn w-full sm:w-auto">
                <Link href={`/research/${item.slug}`}>
                  <span>Read manuscript overview</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>

          <aside className="rounded-xl border border-stone bg-ivory/75 p-5 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-dark">
              Status &amp; Verification
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Current Stage
                </dt>
                <dd className="mt-0.5 font-medium text-navy">{item.statusLabel}</dd>
              </div>
              {item.publisher ? (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Venue Listed
                  </dt>
                  <dd className="mt-0.5 text-charcoal">{item.publisher}</dd>
                </div>
              ) : null}
              {item.statusLastVerified ? (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Status Check
                  </dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {item.statusLastVerified}
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </div>
      </article>
    </SpotlightCard>
  );
}
