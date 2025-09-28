"use client";

import { FloatingNav } from "../components/layout/FloatingNav";
import { HeroSection } from "../components/sections/HeroSection";
import { OperateSection } from "../components/sections/OperateSection";
import { SolutionsSection } from "../components/sections/SolutionsSection";
import { ApproachSection } from "../components/sections/ApproachSection";
import { ContactSection } from "../components/sections/ContactSection";
import { StatHighlightsSection } from "../components/sections/StatHighlightsSection";
import { navItems } from "../content/home";
import { useActiveSection } from "../hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.href.replace("#", ""));

export default function Home() {
  const activeSection = useActiveSection(sectionIds, {
    defaultActive: "home",
    threshold: 0.35,
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050616] text-foreground" style={{ margin: 0, padding: 0, position: 'relative' }}>
      {/* Temporarily commented out background gradients to debug LiquidEther
      <div
        className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(180deg,#040310,_#060a1a_38%,_#020109_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(103,63,255,0.35),transparent_70%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(28,170,255,0.18),transparent_72%)]"
        aria-hidden
      />
      */}
      <FloatingNav activeSection={activeSection} navItems={navItems} />

      <main className="relative z-20" style={{ margin: 0, padding: 0 }}>
        <HeroSection />

        <section className="relative isolate -mt-10 pt-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(111,83,255,0.35),transparent_72%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-[#070428]/0 via-[#070427]/85 to-[#050616]"
          />
          <div className="relative mx-auto w-full max-w-[min(90rem,100vw-3rem)] px-6 pb-10 sm:px-10">
            <StatHighlightsSection />
          </div>
        </section>

        <OperateSection />
        <SolutionsSection />
        <ApproachSection />
        <ContactSection />
      </main>
    </div>
  );
}
