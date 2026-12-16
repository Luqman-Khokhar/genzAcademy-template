import { CountUp } from "@/components/home/CountUp";
import { site } from "@/lib/site";

/** Key figures, shown as an ink band along the bottom of the hero. */
export function Highlights() {
  return (
    <div className="relative border-t-2 border-ink bg-ink">
      <dl className="mx-auto m-0 grid max-w-310 grid-cols-2 px-6 lg:grid-cols-4">
        {site.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center gap-1.5 px-3 py-6 text-center lg:py-7 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="order-2 text-13 font-semibold text-lilac sm:text-sm">{stat.label}</dt>
            <dd className="order-1 m-0 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-extrabold tracking-[-0.02em] text-sun">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
