import { GraduationCap } from "lucide-react";
import { profile } from "@/content/profile";
import { educationList } from "@/content/education";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function AboutEducationSection() {
  return (
    <SectionContainer id="about" surface="ivory">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <Reveal>
            <SectionHeading
              eyebrow="About & Academic Background"
              title={profile.introTheme}
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal prose-measure">
              <p>{profile.shortBio}</p>
              <p>
                My focus is on building a steady, evidence-based foundation across
                pharmaceutical sciences—combining undergraduate coursework with
                quality systems exposure, scientific literature synthesis, and
                dialogue across wider healthcare and sustainability forums.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delayMs={80}>
            <Card>
              <CardHeader className="pb-0">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-teal-dark">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
              </CardHeader>

              <CardContent className="mt-6 space-y-6">
                {educationList[0] ? (
                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl text-navy">
                        {educationList[0].qualification}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {educationList[0].periodLabel}
                      </span>
                    </div>

                    {educationList[0].department ? (
                      <p className="mt-2 text-sm font-medium text-charcoal">
                        {educationList[0].department}
                      </p>
                    ) : null}
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {educationList[0].institution}
                      {educationList[0].location
                        ? ` · ${educationList[0].location}`
                        : ""}
                    </p>

                    {educationList[0].result ? (
                      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-stone bg-ivory/70 px-4 py-3">
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-teal-dark">
                          Academic Result
                        </span>
                        <span className="font-mono text-sm font-medium text-navy">
                          {educationList[0].result}
                        </span>
                        {educationList[0].resultNote ? (
                          <span className="text-xs text-muted-foreground">
                            ({educationList[0].resultNote})
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                ) : null}

                {educationList.length > 1 ? (
                  <>
                    <Separator />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        Earlier Education
                      </p>
                      <ul className="mt-3 space-y-3">
                        {educationList.slice(1).map((edu) => (
                          <li
                            key={`${edu.institution}-${edu.qualification}`}
                            className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                          >
                            <div>
                              <span className="font-medium text-navy">
                                {edu.qualification}
                              </span>
                              <span className="text-muted-foreground">
                                {" "}
                                — {edu.institution}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-muted-foreground">
                              {edu.periodLabel}
                              {edu.result ? ` · ${edu.result}` : ""}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : null}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </SectionContainer>
  );
}
