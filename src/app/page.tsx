import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />

        {/* Phase 2 anchor marker for nav links until Phase 3 sections are implemented */}
        <section
          id="projects"
          aria-label="Upcoming Portfolio Sections"
          className="border-t border-ivory/[0.08] bg-navy-deep px-6 py-10 md:px-10"
        >
          <div id="about" />
          <div id="expertise" />
          <div id="experience" />
          <div id="credentials" />
          <div id="contact" />
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-pale-blue/75">
                Phase 2 Active Build
              </p>
              <p className="text-sm text-muted-grey">
                Navigation, design tokens, and Hero Section are live. Sections 02–08 will be implemented in Phase 3 upon approval.
              </p>
            </div>
            <a
              href="#hero"
              className="rounded-full border border-ivory/15 px-4 py-2 text-xs font-medium text-ivory/80 transition-colors hover:border-ivory/35 hover:text-ivory"
            >
              Back to top ↑
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
