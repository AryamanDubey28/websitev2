import SplitText from "../SplitText";
import { processSteps } from "../../content/home";

export function ApproachSection() {
  return (
    <section id="approach" className="relative py-24">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-[-8rem] -z-10 h-[36rem] bg-[radial-gradient(115%_90%_at_50%_0%,rgba(129,140,248,0.18),transparent_75%)]"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl space-y-14 px-6">
        <div className="text-center md:text-left">
          <SplitText
            text="How Async ships private agents"
            tag="h2"
            className="text-3xl font-semibold md:text-4xl"
            delay={40}
            duration={0.75}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.25}
            rootMargin="-80px"
            textAlign="left"
          />
          <p className="mt-4 text-base text-white/70 md:max-w-3xl">
            A proven playbook that keeps humans in control while your agents take on the heavy lift.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(101,67,255,0.2),rgba(9,12,32,0.82))] p-6 shadow-[0_22px_65px_rgba(7,6,24,0.45)] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_28px_80px_rgba(92,55,255,0.35)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.25),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex h-full flex-col gap-4 text-left">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
