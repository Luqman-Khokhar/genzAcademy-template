import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

const VALUES = [
  { title: "Learn by doing", text: "Every class happens at a computer, with projects instead of only theory." },
  { title: "Small batches", text: "Fewer students per class, so teachers can help each one personally." },
  { title: "Career-focused", text: "Skills chosen for jobs and freelancing, so students leave ready to earn." },
  { title: "Flexible timings", text: "Morning and evening batches around school, college or work." },
] as const;

const years = site.stats[0];

function FounderPortrait({ founder }: { founder: (typeof site.founders)[number] }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-4 text-center">
      <div className="relative size-40 overflow-hidden rounded-full border border-white/15 bg-subtle/35 sm:size-48 lg:size-52">
        {founder.image ? (
          <Image src={founder.image} alt={founder.name} fill sizes="208px" className="object-cover" />
        ) : (
          <span className="flex size-full items-center justify-center text-white/45">
            <Icon name="user" size={56} strokeWidth={1.4} label="Photo coming soon" />
          </span>
        )}
      </div>
      <figcaption className="flex flex-col gap-1">
        <span className="text-17 font-extrabold">{founder.name}</span>
        <span className="text-13 font-semibold tracking-[0.06em] text-lilac-400 uppercase">{founder.role}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Full-screen about band. As it scrolls in, the panel opens from an inset rounded card to full bleed and
 * the content rises in; as it scrolls out, both reverse (see `.inout-*` in globals.css).
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="inout-scope relative">
      <div className="inout-panel flex min-h-svh items-center bg-brand py-24 text-white lg:py-28">
        <div className="inout-content mx-auto flex w-full max-w-310 flex-col gap-16 px-6 lg:gap-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div className="parallax flex items-start justify-center gap-6 [--parallax:24px] sm:gap-10 lg:justify-start">
              {site.founders.map((founder, i) => (
                <FounderPortrait key={i} founder={founder} />
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <span className="eyebrow text-sun">
                <span aria-hidden="true" className="h-px w-8 bg-sun" />
                About us
              </span>
              <h2 id="about-h" className="m-0 text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
                Built by teachers, for students who want <span className="italic-accent font-medium text-sun">real skills.</span>
              </h2>
              <blockquote className="m-0 border-l-2 border-sun pl-5 font-display text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-lilac italic">
                We started GenZ so that students in {site.city} could learn the same practical computer skills as
                anywhere else: at a real computer, in small classes, with teachers who know each of them by name.
              </blockquote>
              <p className="m-0 text-15 leading-relaxed text-lilac-400">
                {years.value}
                {years.suffix} years of teaching · {site.city}, Pakistan
              </p>
            </div>
          </div>

          <ol className="m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v.title} className="group relative border-t border-white/12 py-5">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-sun transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
                />
                <div className="flex items-baseline gap-3">
                  <span className="text-13 font-bold text-sun tabular-nums">0{i + 1}</span>
                  <h3 className="m-0 text-17 font-extrabold transition-transform duration-300 ease-out-soft group-hover:translate-x-1">
                    {v.title}
                  </h3>
                </div>
                <p className="m-0 mt-2 pl-7 text-15 leading-relaxed text-lilac-400">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
