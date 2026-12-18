"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { HeroPreviewGallery } from "@/components/sections/HeroPreviewGallery";
import { HeroPortraitPlaceholder } from "@/components/sections/HeroPortraitPlaceholder";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const textTransition = (delay: number) => ({
    duration: shouldReduceMotion ? 0 : 0.75,
    delay: shouldReduceMotion ? 0 : delay,
    ease: [0.22, 1, 0.36, 1] as const,
  });

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="bg-hero-atmosphere relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-20 pb-7 md:pb-12"
    >
      {/* Subtle architectural crosshair grid */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-55"
      />

      {/* Fanned editorial preview frames behind upper portrait (mirrors 00:00-00:02) */}
      <HeroPreviewGallery />

      {/* Main container */}
      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-end px-6 md:px-10">
        {/* Dominant center-right portrait stage */}
        <div className="relative z-20 flex w-full justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:justify-center lg:pl-[24%]">
          <HeroPortraitPlaceholder />
        </div>

        {/* Bottom dark scrim behind foreground text & portrait fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-64 bg-gradient-to-t from-navy-deep via-navy-deep/85 to-transparent lg:h-72"
        />

        {/* Bottom editorial row: Left Typography + Right Signature */}
        <div className="relative z-30 mt-3 flex flex-col gap-6 sm:mt-0 lg:flex-row lg:items-end lg:justify-between">
          {/* Bottom-Left Editorial Copy Block */}
          <div className="max-w-[660px]">
            {/* Identity Micro-Labels */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.05)}
              className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium uppercase tracking-[0.18em] text-pale-blue/85 sm:mb-3 sm:gap-x-2.5 sm:text-[11px] sm:tracking-[0.2em]"
            >
              <span>{IDENTITY.name}</span>
              <span aria-hidden="true" className="text-ivory/30">
                /
              </span>
              <span className="text-muted-grey">{IDENTITY.roleTitle}</span>
              <span className="rounded-full border border-accent-blue/35 bg-accent-blue/10 px-2 py-0.5 text-[9px] tracking-[0.14em] text-pale-blue sm:px-2.5 sm:text-[9.5px] sm:tracking-[0.16em]">
                {IDENTITY.roleSubLabel}
              </span>
            </motion.div>

            {/* Oversized Serif Headline */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.14)}
              className="font-serif text-[clamp(2.15rem,4.1vw,3.85rem)] font-normal leading-[1.01] tracking-[-0.025em] text-ivory"
            >
              <span className="block">{IDENTITY.heroHeadlineLine1}</span>
              <span className="block italic text-pale-blue">
                {IDENTITY.heroHeadlineLine2}
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.22)}
              className="mt-3 max-w-[470px] text-[13.5px] leading-[1.58] text-muted-grey sm:mt-4 sm:text-[15px] sm:leading-[1.6]"
            >
              {IDENTITY.heroDescription}
            </motion.p>

            {/* Verified Credential & Location */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.28)}
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-pale-blue/85 sm:mt-3.5 sm:text-[12px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent-blue" aria-hidden="true" />
                <span>{IDENTITY.credentialBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-grey">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-pale-blue/70" aria-hidden="true" />
                <span>{IDENTITY.location}</span>
              </span>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.34)}
              className="mt-5 flex flex-col items-start gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              {/* Primary Pill CTA mirroring reference button */}
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full border border-ivory/25 bg-ivory/[0.06] py-1.5 pl-1.5 pr-4.5 text-[12.5px] font-medium text-ivory backdrop-blur-md transition-all duration-300 hover:border-ivory/50 hover:bg-ivory/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue sm:gap-3 sm:pr-5 sm:text-[13px]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory text-navy-deep transition-transform duration-300 group-hover:scale-105 sm:h-8 sm:w-8">
                  <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span>Explore my work</span>
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <ResumeDownloadButton href={IDENTITY.resumePath} variant="pill" />

                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-ivory/10 px-3.5 py-2 text-[12.5px] font-medium text-muted-grey transition-colors hover:border-ivory/25 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue sm:border-transparent sm:px-2 sm:text-[13px]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Bottom-Right Subtle Signature & Experience Label (desktop) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={textTransition(0.42)}
            className="hidden flex-col items-end gap-1.5 text-right lg:flex"
          >
            <span className="font-serif text-2xl italic tracking-tight text-ivory/35">
              {IDENTITY.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-grey/65">
              {IDENTITY.experienceSummary}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
