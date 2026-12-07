import { profile } from "@/content/profile";
import { educationList } from "@/content/education";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Reveal } from "@/components/ui/Reveal";

export function ProfileSnapshot() {
  const edu = educationList[0];

  const facts = [
    { label: "Status", value: "B.Pharm Student" },
    { label: "Institution", value: edu?.institution ?? "MGM University" },
    { label: "Duration", value: edu?.periodLabel ?? "2023–2027" },
    { label: "Academic Record", value: edu?.result ?? "CGPA 8.0" },
  ];

  return (
    <SectionContainer surface="white" className="py-9 sm:py-12">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-dark">
              Profile Snapshot
            </p>
            <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl leading-snug text-navy">
              {profile.introHeading}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-charcoal prose-measure">
              {profile.introBody}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-y-4 border-t border-stone pt-5 sm:grid-cols-4 sm:divide-x sm:divide-stone">
              {facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={idx === 0 ? "sm:pr-5" : "sm:px-5 last:sm:pr-0"}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
