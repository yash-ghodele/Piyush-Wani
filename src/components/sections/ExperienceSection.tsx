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
          title="Pharmaceutical experience"
          description="Hands-on exposure to industry quality systems and documentation."
        />
      </Reveal>

      <div className="mt-5 space-y-4">
        {experienceList.map((item) => (
          <Reveal key={item.slug}>
            <ExperienceCard item={item} />
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
