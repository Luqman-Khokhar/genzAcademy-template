import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

const VALUES = [
  { title: "Learn by doing", text: "Every class happens at a computer, with projects instead of only theory.", tone: "bg-sun", tilt: "hover:-rotate-2" },
  { title: "Small batches", text: "Fewer students per class, so teachers can help each one personally.", tone: "bg-mint", tilt: "hover:rotate-2" },
  { title: "Career-focused", text: "Skills chosen for jobs and freelancing, so students leave ready to earn.", tone: "bg-white", tilt: "hover:-rotate-2" },
  { title: "Flexible timings", text: "Morning and evening batches around school, college or work.", tone: "bg-lilac", tilt: "hover:rotate-2" },
] as const;

const years = site.stats[0];

/** Polaroid-style founder card. Both cards are the same size and height; tilts mirror each other. */
function FounderCard({ founder, tilt }: { founder: (typeof site.founders)[number]; tilt: string }) {
  return (
    <figure
      className={`brutal relative m-0 flex w-full max-w-60 flex-col gap-3 rounded-16 bg-white p-3 pb-4 text-ink transition-transform duration-300 ease-out-soft hover:rotate-0 ${tilt}`}
    >
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-sun/80" />
      <div className="relative aspect-square overflow-hidden rounded-10 border-2 border-ink bg-subtle/40">
        {founder.image ? (
          <Image src={founder.image} alt={founder.name} fill sizes="240px" className="object-cover" />
        ) : (
          <span className="flex size-full items-center justify-center text-white">
            <Icon name="user" size={64} strokeWidth={1.4} label="Photo coming soon" />
          </span>
        )}
      </div>
      <figcaption className="flex flex-col items-center gap-1.5 text-center">
        <span className="text-17 font-extrabold">{founder.name}</span>
        <span className="rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-11 font-extrabold tracking-[0.08em] uppercase">
          {founder.role}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Full-screen about band in the sticker style. As it scrolls in, the panel opens from an inset rounded card
 * to full bleed and the content rises in; as it scrolls out, both reverse (see `.inout-*` in globals.css).
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="inout-scope relative">
      <div className="inout-panel dot-grid-light flex min-h-svh items-center bg-brand py-16 sm:py-24 text-white lg:py-28">
        <div className="inout-content mx-auto flex w-full max-w-310 flex-col gap-16 px-6">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div className="parallax flex items-start justify-center gap-5 [--parallax:24px] sm:gap-8 lg:justify-start">
              {site.founders.map((founder, i) => (
                <FounderCard key={i} founder={founder} tilt={i % 2 ? "rotate-2" : "-rotate-2"} />
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <span className="brutal self-start rotate-2 rounded-full bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] text-ink uppercase">
                ✦ About us
              </span>
              <h2 id="about-h" className="m-0 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
                Built by teachers, for students who want{" "}
                <span className="relative ml-[0.15em] inline-block whitespace-nowrap">
                  <span aria-hidden="true" className="brutal absolute inset-x-[-0.15em] inset-y-[0.06em] -rotate-2 rounded-10 bg-sun" />
                  <span className="relative text-ink">real skills.</span>
                </span>
              </h2>
              <figure className="brutal relative m-0 rounded-20 rounded-bl-none bg-white p-5.5 text-ink shadow-[6px_6px_0_var(--color-sun)]">
                <span aria-hidden="true" className="absolute -top-5 -left-2 font-display text-[4.5rem] leading-none text-accent">
                  &ldquo;
                </span>
                <blockquote className="m-0 font-display text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed italic">
                  We started GenZ so that students in {site.city} could learn the same practical computer skills as
                  anywhere else: at a real computer, in small classes, with teachers who know each of them by name.
                </blockquote>
                <figcaption className="mt-3 text-12 font-extrabold tracking-[0.08em] text-muted uppercase">
                  The founders · {years.value}
                  {years.suffix} years in {site.city}
                </figcaption>
              </figure>
            </div>
          </div>

          <ol className="no-scrollbar -mx-6 m-0 flex list-none snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pt-1 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                className={`brutal brutal-press flex w-[72%] shrink-0 snap-start flex-col gap-2 rounded-18 p-5 text-ink sm:w-auto ${v.tone} ${v.tilt}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-ink text-12 font-extrabold text-sun tabular-nums">
                    0{i + 1}
                  </span>
                  <h3 className="m-0 text-17 font-extrabold">{v.title}</h3>
                </div>
                <p className="m-0 text-15 leading-relaxed text-ink/75">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
