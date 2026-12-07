"use client";

import { useRef, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { educationList } from "@/content/education";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Button } from "@/components/ui/button";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { HeroVideoBackdrop } from "@/components/sections/HeroVideoBackdrop";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryEducation = educationList[0];

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(40);
  const smoothX = useSpring(cursorX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 55, damping: 22 });

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(184, 132, 84, 0.13), rgba(92, 133, 128, 0.08) 40%, transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    cursorX.set(((e.clientX - rect.left) / rect.width) * 100);
    cursorY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    cursorX.set(50);
    cursorY.set(40);
  }

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.68,
      delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-ivory py-8 sm:py-12"
    >
      <HeroVideoBackdrop />
      <AmbientGlow variant="light" />

      {/* Interactive soft radial light wash following pointer */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid w-full max-w-[1080px] items-center gap-7 px-4 sm:gap-9 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-teal-dark sm:text-xs sm:tracking-[0.18em]"
          >
            <span aria-hidden="true" className="hidden h-px w-6 bg-teal-dark/60 sm:inline-block" />
            <span>{profile.eyebrow}</span>
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-3 font-serif text-[2rem] leading-[1.14] tracking-tight text-navy sm:mt-4 sm:text-[2.75rem] sm:leading-[1.12] lg:text-[3.1rem]"
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-4 text-base leading-relaxed text-charcoal sm:mt-5 sm:text-lg prose-measure"
          >
            {profile.heroSummary}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="group shadow-[0_10px_28px_-10px_rgba(48,36,24,0.28)] hover:shadow-[0_14px_32px_-10px_rgba(48,36,24,0.36)]"
            >
              <Link href="/#research">
                <span>Explore my work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="group bg-card/80 backdrop-blur-xs">
              <Link href="/#contact">
                <span>Get in touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <PortraitFrame
            src={profile.portrait}
            alt={profile.portraitAlt}
            monogram={profile.monogram}
            fullName={profile.fullName}
            descriptor={profile.descriptor}
            institution={
              primaryEducation
                ? `${primaryEducation.department ? `${primaryEducation.department}, ` : ""}${primaryEducation.institution}`
                : "MGM University"
            }
            degree={
              primaryEducation?.qualification ?? "Bachelor of Pharmacy (B.Pharm)"
            }
            period={primaryEducation?.periodLabel ?? "2023–2027"}
          />
        </motion.div>
      </div>
    </section>
  );
}
