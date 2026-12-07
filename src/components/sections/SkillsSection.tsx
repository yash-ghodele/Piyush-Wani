import { skillGroups } from "@/content/skills";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillGroup } from "@/components/cards/SkillGroup";
import { Reveal } from "@/components/ui/Reveal";

export function SkillsSection() {
  return (
    <SectionContainer id="skills" surface="quiet">
      <Reveal>
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills and capabilities"
          description="Core research, analytical, digital, and visual skills."
        />
      </Reveal>

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.id} delayMs={idx * 70} className="h-full">
            <SkillGroup group={group} />
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
