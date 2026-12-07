import { interestAreas } from "@/content/interests";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function InterestGrid() {
  return (
    <SectionContainer id="interests" surface="ivory">
      <Reveal>
        <SectionHeading
          eyebrow="Areas of Exploration"
          title="Science, communication, and impact."
          description="Key themes guiding my coursework, writing, and initiatives."
        />
      </Reveal>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        {interestAreas.map((area, idx) => (
          <Reveal key={area.id} delayMs={idx * 65} className="h-full">
            <SpotlightCard className="h-full">
              <article className="flex h-full flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-teal-dark">
                      {area.index}
                    </span>
                    <span className="rounded-md border border-stone bg-ivory px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {area.tag}
                    </span>
                  </div>
                  <div className="mt-3 h-px w-8 bg-warm/70 transition-all duration-300 group-hover:w-14" />
                  <h3 className="mt-3 font-serif text-lg sm:text-xl text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                    {area.description}
                  </p>
                </div>
              </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
