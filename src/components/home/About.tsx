import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/lib/site";

const VALUES: { title: string; text: string; icon: IconName; tone: string }[] = [
  { title: "Learn by doing", text: "Every class happens at a computer, with assignments and projects instead of only theory.", icon: "terminal", tone: "bg-brand-100 text-brand" },
  { title: "Small batches", text: "Fewer students per class, so teachers can help each one personally.", icon: "users", tone: "bg-sky-100 text-sky" },
  { title: "Career-focused", text: "Skills chosen for jobs and freelancing, so students leave ready to earn.", icon: "briefcase", tone: "bg-accent-100 text-accent" },
  { title: "Flexible timings", text: "Morning and evening batches that fit around school, college or work.", icon: "clock", tone: "bg-leaf-100 text-leaf" },
];

export function About() {
  return (
    <section id="about" className="mx-auto flex max-w-310 flex-wrap items-stretch gap-14 px-6 pt-25 pb-10">
      <div className="reveal flex flex-[1_1_420px] flex-col gap-5.5">
        <span className="eyebrow text-accent">
          <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-accent" />
          About us
        </span>
        <h2 className="m-0 text-[clamp(2.125rem,3.6vw,2.875rem)] leading-tight font-extrabold tracking-[-0.015em] text-brand">
          A computer college built around <span className="italic-accent text-sky">real skills</span>
        </h2>
        <p className="m-0 text-17 leading-[1.75] text-body">
          GenZ Academy trains students in the skills employers and freelancers actually use. Classes are
          hands-on from day one, batches stay small, and every course ends with a diploma students can verify online.
        </p>
        <div className="relative mt-auto flex flex-col gap-4.5 overflow-hidden rounded-22 bg-brand px-8 py-7.5 text-white">
          <div aria-hidden="true" className="ring-deco -top-22 -right-17 size-55 border-brand-600" />
          <div aria-hidden="true" className="ring-deco -top-10 -right-5 size-32 border-brand-600" />
          <span className="eyebrow relative text-13 text-sun">Our mission</span>
          <p className="relative m-0 font-display text-2xl leading-snug font-medium italic">
            To make practical, quality computer education affordable for every student in our community.
          </p>
          <div className="relative flex flex-wrap gap-x-7 gap-y-3 border-t border-brand-500 pt-4.5 text-sm text-lilac">
            <span className="inline-flex items-center gap-2">
              <Icon name="calendar" className="text-sun" />
              Established {site.established}
            </span>
            <span className="inline-flex items-center gap-2">
              <Icon name="pin" className="text-sun" />
              {site.city}, Pakistan
            </span>
          </div>
        </div>
      </div>
      <div className="grid flex-[1.35_1_520px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4.5">
        {VALUES.map((v, i) => (
          <div
            key={v.title}
            className="group reveal card relative flex flex-col gap-3.5 p-7 transition-[transform,border-color] duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand"
          >
            <span aria-hidden="true" className="absolute top-4.5 right-6 text-44 leading-none font-extrabold text-ghost">
              0{i + 1}
            </span>
            <span
              className={`flex size-13 items-center justify-center rounded-14 transition-colors duration-300 group-hover:bg-brand group-hover:text-white ${v.tone}`}
            >
              <Icon name={v.icon} size={26} strokeWidth={1.8} />
            </span>
            <h3 className="m-0 text-19 font-extrabold">{v.title}</h3>
            <p className="m-0 text-15 leading-relaxed text-muted">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
