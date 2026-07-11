import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { kindLabel, plural } from "@/lib/format";
import type { CourseDTO } from "@/types";

/** Splits the title so the last word gets the italic accent, as in the design. */
function splitTitle(title: string): [string, string] {
  const words = title.split(" ");
  if (words.length < 2) return ["", title];
  return [words.slice(0, -1).join(" "), words.at(-1)!];
}

export function CourseHero({ course }: { course: CourseDTO }) {
  const [lead, last] = splitTitle(course.title);
  return (
    // Band colour is per-course data set by admins.
    <section className="relative animate-pop-in overflow-hidden text-white" style={{ backgroundColor: course.color }}>
      <div aria-hidden="true" className="ring-deco -top-65 -right-45 size-160 border-white/20" />
      <div aria-hidden="true" className="ring-deco -top-37.5 -right-15 size-105 border-white/20" />
      <div className="relative mx-auto flex max-w-310 flex-col gap-5.5 px-6 pt-10 pb-18">
        <Breadcrumb
          className="text-white/85"
          items={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: course.title }]}
        />
        <div className="flex flex-wrap gap-2.5">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-13 font-bold text-ink">{kindLabel(course.kind)}</span>
          <span className="rounded-full bg-sun px-3.5 py-1.5 text-13 font-bold text-sun-ink">
            New batch · {course.nextBatch || "[START DATE]"}
          </span>
        </div>
        <h1 className="m-0 max-w-205 text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] font-extrabold tracking-[-0.02em]">
          {lead} <span className="italic-accent">{last}</span>
        </h1>
        <p className="m-0 max-w-160 text-19 leading-relaxed text-white/90">{course.overview || course.description}</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-15 font-semibold">
          <span className="inline-flex items-center gap-2">
            <Icon name="clock" size={20} />
            {course.duration || "[Duration]"}
          </span>
          {course.modules.length > 0 && (
            <span className="inline-flex items-center gap-2">
              <Icon name="book" size={20} />
              {plural(course.modules.length, "module")}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Icon name="medal" size={20} />
            Diploma on completion
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="building" size={20} />
            On campus
          </span>
        </div>
      </div>
    </section>
  );
}
