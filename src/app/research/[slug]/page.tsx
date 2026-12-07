import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, Info } from "lucide-react";
import { researchItems } from "@/content/research";
import { profile } from "@/content/profile";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ExternalLink } from "@/components/ui/ExternalLink";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return researchItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = researchItems.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Research Entry Not Found" };
  }

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: `${item.title} | ${profile.displayName}`,
      description: item.summary,
    },
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = researchItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <article className="bg-ivory py-7 sm:py-11">
      <div className="mx-auto max-w-[880px] px-4 sm:px-8">
        <Link
          href="/#research"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy transition-colors hover:text-teal-dark"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to research</span>
        </Link>

        <header className="mt-5 border-b border-stone pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge label={item.statusLabel} tone="accent" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.type}</span>
            </span>
          </div>

          <h1 className="mt-4 font-serif text-2xl sm:text-[2.25rem] leading-[1.18] tracking-tight text-navy">
            {item.title}
          </h1>

          {item.publisher ? (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">
              Publisher listed: {item.publisher}
            </p>
          ) : null}
        </header>

        <div className="mt-7 grid gap-7 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="font-serif text-xl sm:text-2xl text-navy"
              >
                Overview
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal prose-measure">
                {item.summary}
              </p>
            </section>

            <section aria-labelledby="scope-heading">
              <h2 id="scope-heading" className="font-serif text-xl sm:text-2xl text-navy">
                Scope &amp; Editorial Notes
              </h2>
              <ul className="mt-3 space-y-2.5 border-t border-stone pt-3.5">
                {item.scopeNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-sm sm:text-base leading-relaxed text-charcoal"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            {item.verificationNote ? (
              <aside className="rounded-2xl border border-stone bg-card p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  <span>Accuracy &amp; Publication Notice</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.verificationNote}
                </p>
              </aside>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-stone bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal-dark">
                Record Metadata
              </p>
              <dl className="mt-4 space-y-4 border-t border-stone pt-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Type
                  </dt>
                  <dd className="mt-0.5 font-medium text-navy">{item.type}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Status
                  </dt>
                  <dd className="mt-0.5 font-medium text-navy">
                    {item.statusLabel}
                  </dd>
                </div>
                {item.publisher ? (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Publisher
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{item.publisher}</dd>
                  </div>
                ) : null}
                {item.statusLastVerified ? (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Verification
                    </dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {item.statusLastVerified}
                    </dd>
                  </div>
                ) : null}
                {item.authors?.length ? (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Authors
                    </dt>
                    <dd className="mt-0.5 text-charcoal">
                      {item.authors.join(", ")}
                    </dd>
                  </div>
                ) : null}
                {item.externalUrl ? (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Article Link
                    </dt>
                    <dd className="mt-1">
                      <ExternalLink href={item.externalUrl} className="text-navy">
                        View publication record
                      </ExternalLink>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
