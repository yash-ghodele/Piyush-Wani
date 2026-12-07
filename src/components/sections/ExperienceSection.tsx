import { experienceList } from "@/content/experience";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceCard } from "@/components/cards/ExperienceCard";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  return (
    <SectionContainer id="experience" surface="ivory">
      <Reveal>
        <SectionHeading
          eyebrow="Industry Exposure"
          title="Practical pharmaceutical experience"
          description="Applying academic learning within quality-focused industry systems and structured documentation environments."
        />
      </Reveal>

      <div className="mt-10 space-y-6">
        {experienceList.map((item) => (
          <Reveal key={item.slug}>
            <ExperienceCard item={item} />
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
