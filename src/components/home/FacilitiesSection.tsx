import { FacilitiesTour } from "@/components/home/FacilitiesTour";

/** Full-screen facilities band in the sticker style; opens in and closes out with scroll. */
export function FacilitiesSection() {
  return (
    <section id="facilities" aria-labelledby="facilities-h" className="inout-scope relative">
      <div className="inout-panel dot-grid flex min-h-svh items-center bg-mint py-16 sm:py-24 text-ink lg:py-28">
        <div className="inout-content mx-auto flex w-full max-w-310 flex-col gap-10 px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-170 flex-col gap-5">
              <span className="brutal self-start -rotate-2 rounded-full bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] uppercase">
                ✦ Facilities
              </span>
              <h2
                id="facilities-h"
                className="m-0 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
              >
                Take a tour of{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span aria-hidden="true" className="brutal absolute inset-x-[-0.15em] inset-y-[0.06em] -rotate-2 rounded-10 bg-white" />
                  <span className="relative">the campus.</span>
                </span>
              </h2>
            </div>
            <p className="m-0 max-w-95 text-17 leading-[1.65] font-medium text-ink/80">
              Everything here is built so you can focus on one thing: actually learning the skill.
            </p>
          </div>
          <FacilitiesTour />
        </div>
      </div>
    </section>
  );
}
