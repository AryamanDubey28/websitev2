import MagicBento from "../MagicBento";
import SplitText from "../SplitText";
import { capabilityCards } from "../../content/home";

export function SolutionsSection() {
  return (
    <section id="solutions" className="relative py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(110%_80%_at_50%_0%,rgba(59,130,246,0.2),transparent_72%)]"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl space-y-16 px-6">
        <div className="space-y-6 text-center md:text-left">
          <SplitText
            text="Built to handle your real-world complexity"
            tag="h2"
            className="text-3xl font-semibold leading-tight md:text-4xl"
            delay={45}
            duration={0.75}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.25}
            rootMargin="-80px"
            textAlign="left"
          />
          <p className="text-base text-white/70 md:max-w-2xl">
            Async agents weave together retrieval, approvals, and monitoring so your organisation can scale trustworthy automation without compromising controls.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {capabilityCards.map((card) => (
            <MagicBento
              key={card.title}
              textAutoHide
              enableSpotlight
              enableBorderGlow
              enableTilt
              enableMagnetism
              spotlightRadius={240}
              glowColor="76, 0, 255"
            >
              <div className="flex h-full flex-col gap-6 text-left">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {card.description}
                  </p>
                </div>
                <ul className="space-y-3 text-sm text-white/70">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MagicBento>
          ))}
        </div>
      </div>
    </section>
  );
}
