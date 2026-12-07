"use client";

import { useRef, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { educationList } from "@/content/education";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Button } from "@/components/ui/button";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

function buildSeamlessWave(y0: number, amp: number): string {
  return [
    `M 0 ${y0}`,
    `C 240 ${y0 - amp}, 480 ${y0 - amp}, 720 ${y0}`,
    `C 960 ${y0 + amp}, 1200 ${y0 + amp}, 1440 ${y0}`,
    `C 1680 ${y0 - amp}, 1920 ${y0 - amp}, 2160 ${y0}`,
    `C 2400 ${y0 + amp}, 2640 ${y0 + amp}, 2880 ${y0}`,
  ].join(" ");
}

const PRIMARY_FLOW_LINES = [
  { y0: 270, amp: 52, opacity: 0.14, width: 1 },
  { y0: 315, amp: 60, opacity: 0.22, width: 1.25 },
  { y0: 360, amp: 68, opacity: 0.28, width: 1.4 },
  { y0: 405, amp: 60, opacity: 0.2, width: 1.15 },
  { y0: 450, amp: 52, opacity: 0.12, width: 0.95 },
];

const SECONDARY_FLOW_LINES = [
  { y0: 295, amp: -46, opacity: 0.11, width: 0.9 },
  { y0: 345, amp: -54, opacity: 0.16, width: 1.05 },
  { y0: 395, amp: -46, opacity: 0.1, width: 0.85 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryEducation = educationList[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contourY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(40);
  const smoothX = useSpring(cursorX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 55, damping: 22 });

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(92, 133, 128, 0.12), rgba(216, 210, 199, 0.12) 38%, transparent 72%)`;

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
      className="relative overflow-hidden bg-ivory pt-9 pb-14 sm:pt-18 sm:pb-24"
    >
      <AmbientGlow variant="light" />

      {/* Interactive soft radial light wash following pointer */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Seamless parallel flowing ribbon waves with gentle diagonal poise */}
      <motion.div
        aria-hidden="true"
        style={{
          y: contourY,
          maskImage:
            "radial-gradient(ellipse 90% 78% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 78% at 50% 50%, #000 50%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -inset-x-10 inset-y-0 min-w-[960px] -rotate-4 sm:min-w-0">
          {/* Primary flowing ribbon stream */}
          <motion.svg
            viewBox="0 0 2880 640"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-[200%] max-w-none"
            fill="none"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            {PRIMARY_FLOW_LINES.map((line) => (
              <path
                key={line.y0}
                d={buildSeamlessWave(line.y0, line.amp)}
                stroke="#5C8580"
                strokeOpacity={line.opacity}
                strokeWidth={line.width}
              />
            ))}
          </motion.svg>

          {/* Secondary subtle harmonic stream */}
          <motion.svg
            viewBox="0 0 2880 640"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-[200%] max-w-none"
            fill="none"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          >
            {SECONDARY_FLOW_LINES.map((line) => (
              <path
                key={line.y0}
                d={buildSeamlessWave(line.y0, line.amp)}
                stroke="#142B3A"
                strokeOpacity={line.opacity}
                strokeWidth={line.width}
              />
            ))}
          </motion.svg>
        </div>
      </motion.div>

      <div className="relative mx-auto grid max-w-[1160px] items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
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
            className="mt-3 font-serif text-[2.05rem] leading-[1.14] tracking-tight text-navy sm:mt-4 sm:text-5xl sm:leading-[1.12] lg:text-[3.4rem]"
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 text-base leading-relaxed text-charcoal sm:text-lg prose-measure"
          >
            {profile.heroSummary}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="group shadow-[0_10px_28px_-10px_rgba(20,43,58,0.34)] hover:shadow-[0_14px_32px_-10px_rgba(20,43,58,0.42)]"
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
