import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="ring-deco motion-ring -top-50 -right-40 size-180 border-brand-600" />
      <div aria-hidden="true" className="ring-deco motion-ring-rev -top-25 -right-15 size-130 border-brand-600" />
      <div className="relative mx-auto flex max-w-310 flex-wrap items-center gap-14 px-6 pt-22 pb-30">
        <div className="flex flex-[1_1_520px] animate-rise flex-col gap-7">
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-sun px-3.5 py-2 text-13 font-bold text-sun-ink">
            <span className="size-2 rounded-full bg-sun-ink" />
            Admissions open · {site.nextBatch}
          </span>
          <h1 className="m-0 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.04] font-extrabold tracking-[-0.02em]">
            Learn computer skills that <span className="italic-accent text-sun">open doors.</span>
          </h1>
          <p className="m-0 max-w-135 text-19 leading-relaxed text-lilac">
            Practical, hands-on courses taught in fully equipped labs, from your first click to job-ready skills in
            design, development and office software.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link href="#courses" className="btn-solid btn-go rounded-12 px-6.5 py-4 text-base">
              Explore courses
              <Icon name="arrowRight" strokeWidth={2.2} />
            </Link>
            <Link href="#portal" className="btn-ghost rounded-12 px-6.5 py-4 text-base">
              Verify a diploma
            </Link>
          </div>
        </div>
        <div className="relative flex min-h-105 flex-[1_1_380px] animate-rise items-center justify-center [animation-delay:150ms]">
          <div className="motion-float flex size-72 items-center justify-center rounded-full bg-white sm:size-90">
            <Image src="/brand/logo.png" alt="" width={270} height={218} priority className="h-auto w-[75%] object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
