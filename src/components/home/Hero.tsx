import Link from "next/link";
import { HeroBackdrop } from "@/components/home/HeroBackdrop";
import { Highlights } from "@/components/home/Highlights";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-brand text-white">
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-310 flex-1 items-center px-6 pt-10 pb-14">
        <div className="flex flex-col gap-7">
          <p className="eyebrow m-0 animate-rise text-sun">
            <span aria-hidden="true" className="h-px w-8 bg-sun" />
            Academy · Your City
          </p>
          <h1 className="m-0 max-w-[14ch] animate-rise text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em] [animation-delay:80ms]">
            Learn computer skills that <span className="italic-accent font-medium whitespace-nowrap text-sun">open doors.</span>
          </h1>
          <p className="m-0 max-w-125 animate-rise text-lg leading-relaxed text-lilac [animation-delay:160ms]">
            Practical, hands-on courses taught in fully equipped labs, from your first click to job-ready skills in
            design, development and office software.
          </p>
          <div className="flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
            <Link href="#courses" className="btn-solid btn-go rounded-10 px-6 py-3.5 text-15">
              Explore courses
              <Icon name="arrowRight" strokeWidth={2.2} />
            </Link>
            <Link href="#portal" className="btn-ghost rounded-10 px-6 py-3.5 text-15">
              Verify a diploma
            </Link>
          </div>
          <p className="m-0 flex animate-rise items-center gap-2.5 text-sm text-lilac-400 [animation-delay:320ms]">
            <Icon name="shieldCheck" size={18} className="shrink-0 text-mint" />
            Every diploma carries a registration number anyone can verify online.
          </p>
        </div>

      </div>

      <Highlights />
    </section>
  );
}
