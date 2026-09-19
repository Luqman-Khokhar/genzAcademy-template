import { site } from "@/lib/site";

export function Highlights() {
  return (
    <section aria-label="Highlights" className="relative mx-auto -mt-14 max-w-310 px-6">
      <div className="reveal grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] overflow-hidden rounded-20 border border-line bg-white">
        {site.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-1.5 px-8 py-7 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`}
          >
            <span className="text-4xl font-extrabold text-brand">{stat.value}</span>
            <span className="text-15 text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
