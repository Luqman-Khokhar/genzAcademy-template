import Image from "next/image";
import Link from "next/link";
import { RotatingWords } from "@/components/home/RotatingWords";
import { Icon } from "@/components/ui/Icon";

const HEADLINE = ["Learn", "computer", "skills", "that"] as const;
const ROTATING = ["open doors.", "build careers.", "pay off."] as const;

/** Stagger step between headline words (ms). */
const STEP = 90;

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="hero-glow -top-40 -left-40 size-130 bg-brand-450" />
      <div aria-hidden="true" className="hero-glow -bottom-50 left-1/3 size-110 bg-accent/40 [animation-delay:-6s]" />
      <div aria-hidden="true" className="ring-deco motion-ring -top-50 -right-40 size-180 border-brand-600" />
      <div aria-hidden="true" className="ring-deco motion-ring-rev -top-25 -right-15 size-130 border-brand-600" />

      <div className="relative mx-auto flex w-full max-w-310 flex-wrap items-center gap-14 px-6 pt-12 pb-30">
        <div className="flex flex-[1_1_520px] flex-col gap-7">
          <h1 className="m-0 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.04] font-extrabold tracking-[-0.02em]">
            {HEADLINE.map((word, i) => (
              <span key={word} className="word-mask mr-[0.25em]">
                <span className="word-in inline-block" style={{ animationDelay: `${i * STEP}ms` }}>
                  {word}
                </span>
              </span>
            ))}
            <RotatingWords words={ROTATING} className="italic-accent block text-sun" />
          </h1>
          <p
            className="m-0 max-w-135 animate-rise text-19 leading-relaxed text-lilac"
            style={{ animationDelay: `${HEADLINE.length * STEP + 150}ms` }}
          >
            Practical, hands-on courses taught in fully equipped labs, from your first click to job-ready skills in
            design, development and office software.
          </p>
          <div
            className="flex animate-rise flex-wrap gap-3.5"
            style={{ animationDelay: `${HEADLINE.length * STEP + 300}ms` }}
          >
            <Link href="#courses" className="btn-solid btn-go rounded-12 px-6.5 py-4 text-base">
              Explore courses
              <Icon name="arrowRight" strokeWidth={2.2} />
            </Link>
            <Link href="#portal" className="btn-ghost rounded-12 px-6.5 py-4 text-base">
              Verify a diploma
            </Link>
          </div>
        </div>
        <div className="relative flex min-h-80 flex-[1_1_380px] animate-pop-in items-center justify-center [animation-delay:250ms] sm:min-h-105">
          <span aria-hidden="true" className="hero-ripple absolute size-72 rounded-full border-2 border-lilac/40 sm:size-90" />
          <div className="motion-float relative flex size-72 items-center justify-center rounded-full bg-white sm:size-90">
            <Image src="/brand/logo.png" alt="" width={270} height={218} priority className="h-auto w-[75%] object-contain" />
          </div>
        </div>
      </div>

      <Link
        href="#courses"
        aria-label="Scroll to courses"
        className="hero-cue absolute bottom-22 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-12 font-semibold tracking-[0.08em] text-lilac uppercase no-underline hover:text-white [@media(min-height:44rem)]:flex"
      >
        Scroll
        <Icon name="chevronDown" size={20} />
      </Link>
    </section>
  );
}
