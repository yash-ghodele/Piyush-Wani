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
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              eyebrow="About & Academic Background"
              title={profile.introTheme}
            />
            <div className="mt-3.5 text-sm sm:text-base leading-relaxed text-charcoal prose-measure">
              <p>{profile.shortBio}</p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delayMs={80}>
            <Card>
              <CardHeader className="pb-0">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-teal-dark sm:text-xs">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
              </CardHeader>

              <CardContent className="mt-3 space-y-4">
                {educationList[0] ? (
                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl text-navy">
                        {educationList[0].qualification}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {educationList[0].periodLabel}
                      </span>
                    </div>

                    {educationList[0].department ? (
                      <p className="mt-1.5 text-sm font-medium text-charcoal">
                        {educationList[0].department}
                      </p>
                    ) : null}
                    <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                      {educationList[0].institution}
                      {educationList[0].location
                        ? ` · ${educationList[0].location}`
                        : ""}
                    </p>

                    {educationList[0].result ? (
                      <div className="mt-3.5 flex flex-wrap items-center gap-2.5 rounded-xl border border-stone bg-ivory/70 px-3.5 py-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-dark">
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
                      <ul className="mt-2.5 space-y-2">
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
