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
          title="Developing breadth across science, communication, and impact."
          description="Core themes guiding my current coursework, writing, and participation—presented as active areas of study and exploration."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {interestAreas.map((area, idx) => (
          <Reveal key={area.id} delayMs={idx * 65} className="h-full">
            <SpotlightCard className="h-full">
              <article className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-teal-dark">
                      {area.index}
                    </span>
                    <span className="rounded-md border border-stone bg-ivory px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {area.tag}
                    </span>
                  </div>
                  <div className="mt-4 h-px w-8 bg-teal transition-all duration-300 group-hover:w-16" />
                  <h3 className="mt-4 font-serif text-xl sm:text-2xl text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal">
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
