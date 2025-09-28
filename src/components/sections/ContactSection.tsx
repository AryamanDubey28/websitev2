import { InteractiveButton } from "../ui/Buttons";

export function ContactSection() {
  return (
    <section id="contact" className="relative pb-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(140deg,rgba(93,63,255,0.32),rgba(16,20,46,0.92))] px-8 py-16 text-center shadow-[0_30px_100px_rgba(9,9,30,0.55)] backdrop-blur-2xl md:px-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 backdrop-blur">
          Ready to move fast?
        </div>
        <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
          Private agents, delivered with velocity — introduce us to your toughest workflows.
        </h2>
        <p className="mt-4 text-base text-white/70">
          Tell us your use-case, and we will scope a production roadmap within 72 hours.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <InteractiveButton href="mailto:hello@async.studio">
            hello@async.studio
          </InteractiveButton>
          <InteractiveButton href="#home" variant="ghost">
            Back to top
          </InteractiveButton>
        </div>
      </div>
    </section>
  );
}
