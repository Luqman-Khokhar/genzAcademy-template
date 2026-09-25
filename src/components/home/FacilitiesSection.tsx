import { FacilitiesTour } from "@/components/home/FacilitiesTour";

export function FacilitiesSection() {
  return (
    <section id="facilities" className="mx-auto flex max-w-310 flex-col gap-9 px-6 pt-25 pb-10">
      <div className="reveal flex flex-wrap items-end justify-between gap-5">
        <div className="flex max-w-155 flex-col gap-3.5">
          <span className="eyebrow text-accent">
            <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-accent" />
            Facilities
          </span>
          <h2 className="m-0 text-[clamp(2.125rem,3.6vw,2.875rem)] leading-tight font-extrabold tracking-[-0.015em] text-brand">
            Take a tour of <span className="italic-accent text-sky">the campus</span>
          </h2>
        </div>
        <p className="m-0 max-w-95 text-base leading-[1.65] text-muted">
          Everything here is built so you can focus on one thing: learning properly.
        </p>
      </div>
      <FacilitiesTour />
    </section>
  );
}
