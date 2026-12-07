import { profile } from "@/content/profile";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Reveal } from "@/components/ui/Reveal";
import { ScientificReticle } from "@/components/ui/ScientificReticle";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { ContactActions } from "@/components/sections/ContactActions";

export function ContactSection() {
  return (
    <SectionContainer
      id="contact"
      surface="navy"
      className="relative overflow-hidden"
    >
      <AmbientGlow variant="dark" />
      <ScientificReticle
        variant="dark"
        className="absolute -left-24 -bottom-24 h-80 w-80 opacity-60"
      />

      <Reveal>
        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              Contact &amp; Enquiries
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl leading-tight text-ivory">
              {profile.contactHeading}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-stone prose-measure">
              {profile.contactBody}
            </p>
            {profile.location ? (
              <p className="mt-3 font-mono text-xs text-stone">
                Based in {profile.location}
              </p>
            ) : null}
          </div>

          <div className="rounded-2xl border border-ivory/20 bg-ivory/6 p-4 sm:p-5 backdrop-blur-xs lg:col-span-6">
            <ContactActions
              email={profile.email}
              phone={profile.phone}
              linkedinUrl={profile.linkedinUrl}
              resumeUrl={profile.resumeUrl}
              orcidUrl={profile.orcidUrl}
            />
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
