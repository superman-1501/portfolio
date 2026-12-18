"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IDENTITY } from "@/data/portfolio";

export function HeroPortraitPlaceholder() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex h-[228px] w-[220px] items-end justify-center sm:h-[340px] sm:w-[320px] md:h-[450px] md:w-[400px] lg:mx-0 lg:h-[80vh] lg:max-h-[720px] lg:w-[560px] xl:w-[600px]"
    >
      {/* Atmospheric pale-blue studio backlight matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-4 bottom-6 rounded-full bg-radial from-pale-blue/22 via-accent-blue/16 to-transparent blur-3xl"
      />

      {IDENTITY.portraitSrc ? (
        <div className="portrait-mask-fade relative h-full w-full overflow-hidden">
          <Image
            src={IDENTITY.portraitSrc}
            alt={`${IDENTITY.name} — ${IDENTITY.roleTitle}`}
            fill
            priority
            className="object-cover object-top"
          />
        </div>
      ) : (
        /* Sculpted studio silhouette placeholder with natural integrated label */
        <>
          <div
            role="img"
            aria-label="Portrait placeholder for Prem Mule until a studio photograph is provided"
            className="portrait-mask-fade relative flex h-full w-full items-end justify-center overflow-hidden"
          >
            <svg
              viewBox="0 0 440 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-auto"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="studioAura" cx="50%" cy="38%" r="54%">
                  <stop offset="0%" stopColor="#E8EEF7" stopOpacity="0.28" />
                  <stop offset="48%" stopColor="#4779E8" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#080B1A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="headShade" x1="172" y1="74" x2="262" y2="210" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B4F82" stopOpacity="0.96" />
                  <stop offset="55%" stopColor="#1C284B" stopOpacity="0.97" />
                  <stop offset="100%" stopColor="#0E152C" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="torsoShade" x1="120" y1="220" x2="320" y2="475" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#304372" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#182344" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#090D1F" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="studioRim" x1="88" y1="68" x2="352" y2="410" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E8EEF7" stopOpacity="0.72" />
                  <stop offset="45%" stopColor="#7AA3F2" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#4779E8" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="shirtInner" x1="220" y1="240" x2="220" y2="365" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#DCE8FA" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#10162B" stopOpacity="0.04" />
                </linearGradient>
              </defs>

              {/* Soft ambient studio aura behind subject */}
              <circle cx="220" cy="196" r="196" fill="url(#studioAura)" />

              {/* Head & neck sculpted volume */}
              <path
                d="M196 196V242H244V196"
                fill="#141E3B"
              />
              <ellipse
                cx="220"
                cy="140"
                rx="55"
                ry="62"
                fill="url(#headShade)"
                stroke="url(#studioRim)"
                strokeWidth="1.2"
              />

              {/* Tailored shoulder & jacket volume */}
              <path
                d="M46 476C52 326 112 242 220 242C328 242 388 326 394 476"
                fill="url(#torsoShade)"
                stroke="url(#studioRim)"
                strokeWidth="1.2"
              />

              {/* Subtle inner collar / lapel depth */}
              <path
                d="M174 246L220 356L266 246C250 243 236 242 220 242C204 242 190 243 174 246Z"
                fill="url(#shirtInner)"
              />
              <path
                d="M174 246L220 356L266 246"
                stroke="#E8EEF7"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Quiet editorial studio caption integrated into lower silhouette */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap sm:bottom-5 lg:bottom-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-ivory/[0.1] bg-navy-mid/55 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-pale-blue/70 backdrop-blur-sm sm:px-3.5 sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue/80" aria-hidden="true" />
              <span>Portrait Placeholder · Prem Mule</span>
            </span>
          </div>
        </>
      )}
    </motion.div>
  );
}
