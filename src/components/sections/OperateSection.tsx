import MagicBento from "../MagicBento";
import SplitText from "../SplitText";

export function OperateSection() {
  return (
    <section className="relative pb-20">
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[32rem] bg-[radial-gradient(115%_85%_at_50%_0%,rgba(91,33,211,0.22),transparent_72%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl pb-12 text-center">
          <SplitText
            text="Operate with confidence from day one"
            tag="h2"
            className="text-3xl font-semibold leading-tight md:text-4xl"
            delay={40}
            duration={0.75}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.25}
            rootMargin="-80px"
            textAlign="center"
          />
          <p className="mt-4 text-base text-white/70">
            Delivery pods embed with your team, stand up infra, and ship resilient private agents that mirror your workflows while guarding every secret.
          </p>
        </div>

        <MagicBento
          textAutoHide
          enableStars
          enableSpotlight
          enableBorderGlow
          enableTilt
          enableMagnetism
          clickEffect
          particleCount={18}
          spotlightRadius={320}
          glowColor="110, 77, 255"
          className="h-full"
        >
          <div className="flex h-full flex-col justify-between gap-10">
            <div className="space-y-4 text-left">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wide text-white/60">
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 font-semibold text-white">
                  Delivery Pods
                </span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 font-semibold text-white/70">
                  Infra Ready
                </span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 font-semibold text-white/60">
                  Guardrails First
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-white">
                Precision agents orchestrated end-to-end
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                Dedicated squads map your workflows, integrate secure connectors, and deploy resilient AI agents that accelerate decisions without leaking context.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[linear-gradient(140deg,rgba(92,63,255,0.2),rgba(9,13,34,0.8))] p-5 shadow-[0_16px_36px_rgba(9,9,32,0.5)] backdrop-blur">
                <p className="text-3xl font-semibold text-white">3x</p>
                <p className="text-xs uppercase tracking-wide text-white/60">
                  Faster workflow automation
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[linear-gradient(140deg,rgba(45,212,191,0.18),rgba(9,13,34,0.8))] p-5 shadow-[0_16px_36px_rgba(9,9,32,0.5)] backdrop-blur">
                <p className="text-3xl font-semibold text-white">0</p>
                <p className="text-xs uppercase tracking-wide text-white/60">
                  Data leaving your perimeter
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[linear-gradient(125deg,rgba(45,212,191,0.16),rgba(109,40,217,0.2),rgba(12,16,38,0.9))] p-5 shadow-[0_18px_42px_rgba(10,10,36,0.55)] backdrop-blur sm:col-span-2">
                <p className="text-sm text-white/70">
                  &ldquo;Async helped us productionise multi-agent workflows with human approvals in under a month — we now resolve customer escalations 40% faster.&rdquo;
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-white">
                  Director of Operations, Fortune 500
                </p>
              </div>
            </div>
          </div>
        </MagicBento>
      </div>
    </section>
  );
}
