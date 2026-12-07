import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileSnapshot } from "@/components/sections/ProfileSnapshot";
import { InterestGrid } from "@/components/sections/InterestGrid";
import { ResearchSpotlight } from "@/components/sections/ResearchSpotlight";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { MilestoneTimeline } from "@/components/sections/MilestoneTimeline";
import { AboutEducationSection } from "@/components/sections/AboutEducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfileSnapshot />
      <InterestGrid />
      <ResearchSpotlight />
      <ExperienceSection />
      <MilestoneTimeline />
      <AboutEducationSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
