import { milestones } from "@/content/milestones";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { InteractiveMilestoneTimeline } from "@/components/sections/InteractiveMilestoneTimeline";

export function MilestoneTimeline() {
  return (
    <SectionContainer id="highlights" surface="white">
      <Reveal>
        <SectionHeading
          eyebrow="Conferences, Summits & Volunteering"
          title="Milestones and participation"
          description="Conferences, summits, training, and volunteering roles."
        />
      </Reveal>

      <Reveal delayMs={80}>
        <InteractiveMilestoneTimeline items={milestones} />
      </Reveal>
    </SectionContainer>
  );
}
