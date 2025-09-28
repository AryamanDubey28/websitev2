import { statHighlights } from "../../content/home";

export function StatHighlightsSection() {
  return (
    <div className="mt-20 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
      {statHighlights.map((card) => (
        <div
          key={card.label}
          className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(130deg,rgba(93,63,255,0.22),rgba(13,18,46,0.85))] p-8 shadow-[0_22px_70px_rgba(8,8,30,0.5)] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_34px_90px_rgba(98,50,255,0.4)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at top, rgba(76, 0, 255, 0.35), rgba(12, 12, 30, 0.05))",
            }}
          />
          <div className="relative flex h-full flex-col justify-between gap-6">
            <div>
              <p className="text-5xl font-semibold text-white">{card.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/60">
                {card.label}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/70">{card.blurb}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
