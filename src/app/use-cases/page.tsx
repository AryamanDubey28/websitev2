"use client";

import Link from "next/link";

import { FloatingNav } from "../../components/layout/FloatingNav";
import { InteractiveButton } from "../../components/ui/Buttons";
import { useActiveSection } from "../../hooks/useActiveSection";

const showcaseNavItems = [
  { label: "Overview", href: "#home" },
  { label: "Video Stories", href: "#videos" },
  { label: "Visual Gallery", href: "#gallery" },
  { label: "Contact", href: "/#contact" },
];

const sectionIds = showcaseNavItems
  .filter((item) => item.href.startsWith("#"))
  .map((item) => item.href.slice(1));

const videoShowcases = [
  {
    title: "Agentic Support Desk",
    blurb: "Watch how Async resolved complex customer escalations with human-in-the-loop guardrails.",
  },
  {
    title: "Compliance Copilot",
    blurb: "Private-first copilots accelerating review cycles across regulated workflows.",
  },
  {
    title: "Realtime Ops Intelligence",
    blurb: "A control room that fuses telemetry, alerts, and autonomous remediation.",
  },
];

const galleryHighlights = [
  {
    title: "Partner Playbooks",
    blurb: "Strategy boards that choreograph multi-agent routines step by step.",
  },
  {
    title: "Secure Integrations",
    blurb: "Connector blueprints showing how Async agents stay inside your perimeter.",
  },
  {
    title: "Analytics Hub",
    blurb: "Impact dashboards that report velocity, savings, and approvals in real-time.",
  },
  {
    title: "Human Review Lanes",
    blurb: "Lightweight approval flows so teams stay confidently in control.",
  },
];

export default function UseCasesPage() {
  const activeSection = useActiveSection(sectionIds, {
    defaultActive: "home",
    threshold: 0.4,
    rootMargin: "-40% 0px -45%",
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050616] text-white">
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(103,63,255,0.32),transparent_72%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,6,22,0.94),rgba(4,3,18,0.88),rgba(7,10,28,0.96))]"
        aria-hidden
      />

      <FloatingNav
        activeSection={activeSection}
        navItems={showcaseNavItems}
        brandHref="/"
        ctaHref="/"
        ctaLabel="Return Home"
      />

      <main className="relative z-10">
        <section
          id="home"
          className="relative isolate scroll-mt-40 px-6 pb-24 pt-40 sm:px-10"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(45,212,191,0.16),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.18),transparent_60%)]" />
          <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70">
              <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
              Use Case Gallery
            </span>
            <h1 className="mt-8 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              Beautiful, Private AI Experiences
            </h1>
            <p className="mt-6 max-w-3xl text-base text-white/70 sm:text-lg">
              Explore a curated look at the private-first agents Async engineers for high-velocity teams. Every showcase blends security, precision tooling, and an interface crafted for executive trust.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <InteractiveButton href="/#contact">Book A Private Demo</InteractiveButton>
              <InteractiveButton href="/" variant="ghost">
                Return Home
              </InteractiveButton>
            </div>
          </div>
        </section>

        <section
          id="videos"
          className="relative scroll-mt-32 px-6 pb-24 sm:px-10"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-transparent via-white/5 to-transparent blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
                Video Stories
              </h2>
              <p className="mt-4 text-base text-white/65">
                Crisp walkthroughs of live deployments, captured with executive-ready narratives and annotated flows.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {videoShowcases.map((video) => (
                <article
                  key={video.title}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_60px_rgba(9,9,26,0.45)] backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.24),rgba(4,7,26,0.9))] shadow-[0_20px_50px_rgba(8,10,32,0.55)]">
                    <div className="aspect-video w-full bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/80 backdrop-blur">
                      <span className="inline-block h-2 w-2 rounded-full bg-white/80" />
                      Coming Soon
                    </span>
                    <button
                      type="button"
                      className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-900 shadow-[0_18px_50px_rgba(9,9,26,0.45)] transition-transform duration-300 group-hover:scale-110"
                      aria-label={`Play ${video.title}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5"
                        aria-hidden
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {video.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {video.blurb}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="gallery"
          className="relative scroll-mt-32 px-6 pb-32 sm:px-10"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-[radial-gradient(140%_90%_at_50%_0%,rgba(124,58,237,0.2),transparent_70%)]" />
          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
                Visual Gallery
              </h2>
              <p className="mt-4 text-base text-white/65">
                Stills, interface studies, and orchestration diagrams that highlight how Async teams ship modern AI systems.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {galleryHighlights.map((item) => (
                <article
                  key={item.title}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-[0_24px_60px_rgba(9,9,26,0.45)] backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <div className="relative mb-4 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.2),rgba(3,7,18,0.95))]">
                    <div className="aspect-[4/3] w-full bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-white/80 backdrop-blur">
                      Placeholder
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.blurb}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center shadow-[0_30px_80px_rgba(9,9,26,0.55)] backdrop-blur-xl">
              <h3 className="text-2xl font-semibold text-white">
                Ready to see a tailored walkthrough?
              </h3>
              <p className="max-w-3xl text-sm text-white/70">
                We co-create with founding teams, enterprise innovation labs, and operator led business units. Share your mission and we will stage a private, contextual demo built on your data.
              </p>
              <InteractiveButton href="/#contact">
                Start Your Project
              </InteractiveButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/20 px-6 py-8 text-center text-xs text-white/50 sm:px-10">
        <p>
          © {new Date().getFullYear()} Async Studios. Use cases provided as high-level previews. Detailed case files available on request.
        </p>
        <p className="mt-2">
          <Link href="/" className="text-white/70 underline-offset-4 transition hover:text-white">
            Return to async.studio
          </Link>
        </p>
      </footer>
    </div>
  );
}
