import Link from "next/link";
import { HeroBackdrop } from "@/components/home/HeroBackdrop";
import { Highlights } from "@/components/home/Highlights";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

/** Pill button in the sticker style: ink outline, hard shadow, lift on hover, press on click. */
const PILL =
  "group inline-flex items-center gap-3 rounded-full border-2 border-ink text-base font-extrabold no-underline shadow-[5px_5px_0_var(--color-ink)] transition-[translate,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-brand text-white">
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-310 flex-1 items-center gap-12 px-6 pt-10 pb-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-7">
          <span className="animate-rise self-start -rotate-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] text-ink uppercase shadow-[4px_4px_0_var(--color-ink)]">
            ✦ Academy · {site.city}
          </span>
          <h1 className="m-0 max-w-[13ch] animate-rise text-[clamp(2.75rem,6vw,5rem)] leading-[1] font-extrabold tracking-[-0.04em] [animation-delay:80ms]">
            Learn computer skills that{" "}
            <span className="relative ml-[0.12em] inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.15em] inset-y-[0.04em] -rotate-2 rounded-12 border-2 border-ink bg-sun shadow-[5px_5px_0_var(--color-ink)]"
              />
              <span className="relative text-ink">open doors.</span>
            </span>
          </h1>
          <p className="m-0 max-w-125 animate-rise text-lg leading-relaxed font-medium text-lilac [animation-delay:160ms]">
            Hands-on courses in fully equipped labs, from your first click to job-ready skills in design, development
            and office software.
          </p>
          <div className="flex animate-rise flex-wrap gap-4 [animation-delay:240ms]">
            <Link href="#courses" className={`${PILL} bg-sun py-2 pr-2 pl-6 text-ink hover:text-ink`}>
              Explore courses
              <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sun transition-transform duration-300 ease-out-soft group-hover:-rotate-45">
                <Icon name="arrowRight" size={18} strokeWidth={2.4} />
              </span>
            </Link>
            <Link href="#portal" className={`${PILL} bg-white px-6 py-3.5 text-ink hover:text-ink`}>
              <Icon name="shieldCheck" size={20} strokeWidth={2.2} className="text-leaf" />
              Verify a diploma
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="relative hidden h-105 lg:block">
          <svg viewBox="0 0 120 120" className="absolute top-0 right-6 size-36 animate-[spin_18s_linear_infinite]">
            <circle cx="60" cy="60" r="58" className="fill-sun stroke-ink" strokeWidth="2.5" />
            <defs>
              <path id="hero-badge" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
            </defs>
            <text className="fill-ink text-[12.5px] font-extrabold tracking-[0.2em]">
              <textPath href="#hero-badge">ADMISSIONS OPEN ✦ JOIN NOW ✦</textPath>
            </text>
            <circle cx="60" cy="60" r="20" className="fill-ink" />
            <path d="M52 60h16M62 54l6 6-6 6" fill="none" className="stroke-sun" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="motion-float absolute top-36 left-0 inline-flex -rotate-6 items-center gap-2 rounded-14 border-2 border-ink bg-mint px-4 py-2.5 text-15 font-extrabold text-ink shadow-[4px_4px_0_var(--color-ink)]">
            <Icon name="monitor" size={18} strokeWidth={2.4} />
            {site.stats[3].value} systems, 1 each
          </span>
          <span className="motion-float absolute top-64 right-0 inline-flex rotate-3 items-center gap-2 rounded-14 border-2 border-ink bg-white px-4 py-2.5 text-15 font-extrabold text-ink shadow-[4px_4px_0_var(--color-ink)] [animation-delay:-1.3s]">
            <Icon name="medal" size={18} strokeWidth={2.4} className="text-accent" />
            Verified diplomas
          </span>
          <span className="motion-float absolute bottom-2 left-16 inline-flex -rotate-2 items-center gap-2 rounded-14 border-2 border-ink bg-lilac px-4 py-2.5 text-15 font-extrabold text-ink shadow-[4px_4px_0_var(--color-ink)] [animation-delay:-2.6s]">
            <Icon name="bolt" size={18} strokeWidth={2.4} className="text-sun-600" />
            No load-shedding stress
          </span>
        </div>
      </div>

      <Highlights />
    </section>
  );
}
