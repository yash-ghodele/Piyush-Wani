import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2 } from "lucide-react";
import { experienceList } from "@/content/experience";
import { profile } from "@/content/profile";
import { StatusBadge } from "@/components/ui/StatusBadge";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return experienceList.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = experienceList.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Experience Entry Not Found" };
  }

  return {
    title: `${item.organization} — ${item.role}`,
    description: item.description,
    openGraph: {
      title: `${item.organization} | ${profile.displayName}`,
      description: item.description,
    },
  };
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = experienceList.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <article className="bg-ivory py-7 sm:py-11">
      <div className="mx-auto max-w-[880px] px-4 sm:px-8">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy transition-colors hover:text-teal-dark"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to experience</span>
        </Link>

        <header className="mt-5 border-b border-stone pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge label={item.period} tone="neutral" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.role}</span>
            </span>
          </div>

          <h1 className="mt-4 font-serif text-2xl sm:text-[2.25rem] leading-[1.18] tracking-tight text-navy">
            {item.organization}
          </h1>
        </header>

        <div className="mt-7 grid gap-7 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section aria-labelledby="summary-heading">
              <h2 id="summary-heading" className="font-serif text-xl sm:text-2xl text-navy">
                Overview
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal prose-measure">
                {item.description}
              </p>
            </section>

            <section aria-labelledby="focus-heading">
              <h2 id="focus-heading" className="font-serif text-xl sm:text-2xl text-navy">
                Key Focus Areas
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {item.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-xl border border-stone bg-card px-4 py-3 text-sm font-medium text-navy"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="context-heading">
              <h2 id="context-heading" className="font-serif text-2xl text-navy">
                Context Notes
              </h2>
              <ul className="mt-4 space-y-3 border-t border-stone pt-4">
                {item.contextNotes.map((note) => (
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
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-stone bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal-dark">
                Internship Record
              </p>
              <dl className="mt-4 space-y-4 border-t border-stone pt-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Organization
                  </dt>
                  <dd className="mt-0.5 font-medium text-navy">
                    {item.organization}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Category
                  </dt>
                  <dd className="mt-0.5 capitalize text-charcoal">
                    {item.category}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Period
                  </dt>
                  <dd className="mt-0.5 text-charcoal">{item.period}</dd>
                </div>
                {item.location ? (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{item.location}</dd>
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
