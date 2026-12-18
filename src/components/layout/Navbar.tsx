"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IDENTITY, NAV_ITEMS } from "@/data/portfolio";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-ivory/[0.08] bg-navy-deep/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 md:px-10"
        >
          {/* Left editorial wordmark */}
          <Link
            href="#hero"
            className="group inline-flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue"
          >
            <span className="font-sans text-[19px] font-semibold tracking-[-0.03em] text-ivory transition-colors group-hover:text-pale-blue">
              {IDENTITY.brandWordmark}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.24em] text-muted-grey/75 sm:inline">
              {IDENTITY.brandName}
            </span>
          </Link>

          {/* Centered-right desktop navigation matching reference simplicity */}
          <div className="hidden items-center gap-7 md:flex lg:gap-8">
            <ul className="flex items-center gap-6 lg:gap-7">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[12.5px] font-normal tracking-[0.02em] text-muted-grey transition-colors duration-200 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ResumeDownloadButton href={IDENTITY.resumePath} variant="nav" />
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-ivory/[0.04] text-ivory transition-colors hover:border-ivory/35 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen editorial overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-navy-deep px-6 pb-10 pt-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-[19px] font-semibold tracking-[-0.03em] text-ivory">
                {IDENTITY.brandWordmark}
                <span className="ml-2 text-[10px] font-medium uppercase tracking-[0.24em] text-muted-grey">
                  {IDENTITY.brandName}
                </span>
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-ivory/[0.04] text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="my-auto flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href} className="border-b border-ivory/[0.08] pb-3">
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between font-serif text-3xl text-ivory transition-colors hover:text-pale-blue"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.18em] text-muted-grey">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <ResumeDownloadButton href={IDENTITY.resumePath} variant="drawer" />
              <div className="flex items-center justify-between border-t border-ivory/[0.08] pt-4 text-xs text-muted-grey">
                <span>{IDENTITY.location}</span>
                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-pale-blue hover:text-ivory"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
