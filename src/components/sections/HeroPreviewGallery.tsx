"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HERO_PREVIEW_CARDS } from "@/data/portfolio";
import type { HeroPreviewCard } from "@/types/portfolio";

const POSITION_STYLES: Record<HeroPreviewCard["position"], string> = {
  "left-outer":
    "hidden md:block md:left-[-3%] lg:left-[1.5%] xl:left-[2.5%] top-[20%] w-[185px] lg:w-[215px] xl:w-[235px] -rotate-[5.5deg] z-10",
  "left-inner":
    "block left-3 sm:left-[5%] md:left-[15%] lg:left-[17%] xl:left-[18.5%] top-[11.5%] sm:top-[11%] w-[132px] sm:w-[195px] lg:w-[225px] xl:w-[250px] -rotate-[5deg] md:-rotate-[2deg] z-[12]",
  "right-inner":
    "block right-3 sm:right-[5%] md:right-[14%] lg:right-[15.5%] xl:right-[17%] top-[13%] sm:top-[11.5%] w-[132px] sm:w-[195px] lg:w-[225px] xl:w-[250px] rotate-[5deg] md:rotate-[2.5deg] z-[12]",
  "right-outer":
    "hidden md:block md:right-[-3%] lg:right-[1%] xl:right-[2%] top-[21%] w-[185px] lg:w-[215px] xl:w-[230px] rotate-[5.5deg] z-10",
};

const VARIANT_STYLES: Record<HeroPreviewCard["variant"], string> = {
  ivory:
    "bg-ivory/92 text-navy-deep border-ivory/40 shadow-[0_24px_60px_rgba(4,6,18,0.6)]",
  navy:
    "bg-navy-mid/90 text-ivory border-ivory/15 shadow-[0_24px_60px_rgba(4,6,18,0.7)] backdrop-blur-md",
  slate:
    "bg-charcoal/90 text-ivory border-ivory/15 shadow-[0_24px_60px_rgba(4,6,18,0.7)] backdrop-blur-md",
  blue:
    "bg-gradient-to-br from-pale-blue/92 to-[#CFE0FA]/92 text-navy-deep border-white/40 shadow-[0_24px_60px_rgba(4,6,18,0.6)]",
};

const MOBILE_COMPACT_LABELS: Partial<Record<HeroPreviewCard["id"], { eyebrow: string; title: string; tag: string }>> = {
  "preview-jhia": {
    eyebrow: "AI · 01",
    title: "Journey Health",
    tag: "LangChain",
  },
  "preview-migration": {
    eyebrow: "MIGRATION",
    title: "SFMC → AJO",
    tag: "Capgemini",
  },
};

export function HeroPreviewGallery() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const slowDriftUp = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : -40]);
  const slowDriftDown = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : 24]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {HERO_PREVIEW_CARDS.map((card, index) => {
        const isOuter = card.position === "left-outer" || card.position === "right-outer";
        const targetOpacity = isOuter ? 0.62 : 0.84;
        const yMotion = isOuter ? slowDriftUp : slowDriftDown;
        const mobileCopy = MOBILE_COMPACT_LABELS[card.id];

        return (
          <motion.div
            key={card.id}
            style={{ y: yMotion }}
            initial={
              shouldReduceMotion
                ? { opacity: targetOpacity }
                : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={{ opacity: targetOpacity, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.1 + index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute rounded-xl border p-2.5 sm:p-3.5 md:p-4 ${POSITION_STYLES[card.position]} ${VARIANT_STYLES[card.variant]}`}
          >
            {/* Minimal architectural header */}
            <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-1.5 sm:pb-2">
              <span className="truncate text-[8px] font-medium uppercase tracking-[0.15em] opacity-65 sm:hidden">
                {mobileCopy ? mobileCopy.eyebrow : card.eyebrow}
              </span>
              <span className="hidden truncate text-[9px] font-medium uppercase tracking-[0.16em] opacity-65 sm:inline">
                {card.eyebrow}
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
            </div>

            {/* Editorial preview miniature */}
            <div className="my-2 space-y-1 sm:my-3 sm:space-y-1.5">
              <p className="font-serif text-[12.5px] leading-tight tracking-tight sm:hidden">
                {mobileCopy ? mobileCopy.title : card.title}
              </p>
              <p className="hidden font-serif text-[15px] leading-tight tracking-tight sm:block">
                {card.title}
              </p>
              <p className="hidden text-[10.5px] leading-snug opacity-70 sm:block">
                {card.subtitle}
              </p>
            </div>

            {/* Abstract mini UI bars + tag */}
            <div className="flex items-center justify-between pt-1 sm:pt-1.5">
              <div className="flex items-center gap-1">
                <span className="h-1 w-4 rounded-full bg-accent-blue/75 sm:w-5" />
                <span className="h-1 w-2 rounded-full bg-current/20 sm:w-2.5" />
              </div>
              <span className="rounded-full border border-current/15 px-1.5 py-0.5 text-[7.5px] font-medium uppercase tracking-[0.1em] opacity-80 sm:hidden">
                {mobileCopy ? mobileCopy.tag : card.metricTag}
              </span>
              <span className="hidden rounded-full border border-current/15 px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.12em] opacity-80 sm:inline">
                {card.metricTag}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
