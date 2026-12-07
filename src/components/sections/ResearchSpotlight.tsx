import { researchItems } from "@/content/research";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResearchCard } from "@/components/cards/ResearchCard";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchSpotlight() {
  return (
    <SectionContainer id="research" surface="quiet">
      <Reveal>
        <SectionHeading
          eyebrow="Research & Scientific Writing"
          title="Research spotlight"
          description="Scientific writing and manuscript work with verified status."
        />
      </Reveal>

      <div className="mt-5 space-y-4">
        {researchItems.map((item) => (
          <Reveal key={item.slug}>
            <ResearchCard item={item} />
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
