import { PortalLookup } from "@/components/home/PortalLookup";

const TICKER = ["Verify any diploma", "No paperwork", "Results in seconds", "Print it", "Share it", "100% genuine"];

function Ticker({ reverse = false }: { reverse?: boolean }) {
  // Rendered twice so the track can loop seamlessly at -50%.
  const items = [...TICKER, ...TICKER];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y-2 border-ink bg-ink py-3 text-sun">
      <div className={`marquee-track flex w-max ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-15 font-extrabold tracking-[0.06em] whitespace-nowrap uppercase">
            {t}
            <span className="text-white">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Full-screen diploma lookup band; opens in and closes out with scroll like the about band. */
export function PortalSection() {
  return (
    <section id="portal" aria-labelledby="portal-h" data-pause-offscreen className="inout-scope relative">
      <div className="inout-panel dot-grid relative flex min-h-svh flex-col justify-between overflow-hidden bg-sun text-ink">
        <Ticker />
        <div className="inout-content relative mx-auto flex w-full max-w-310 flex-wrap items-center gap-14 px-6 py-14 sm:py-20 lg:py-24">
          <PortalLookup />
        </div>
        <Ticker reverse />
      </div>
    </section>
  );
}
