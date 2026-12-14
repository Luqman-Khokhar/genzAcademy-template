import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { feeLabel, kindLabel } from "@/lib/format";
import type { CourseDTO } from "@/types";

interface CourseCardProps {
  course: CourseDTO;
  className?: string;
  style?: CSSProperties;
}

/** Course summary card. The whole card is one link to the course page. */
export function CourseCard({ course, className, style }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      // Accent colour is per-course data set by admins.
      style={{ ...style, "--course": course.color } as CSSProperties}
      className={cn(
        "course-card group relative flex flex-col rounded-18 border-2 border-ink bg-white p-5.5 text-ink no-underline shadow-[5px_5px_0_var(--color-ink)] transition-[translate,rotate,box-shadow] duration-200 ease-out-soft hover:-translate-x-0.5 hover:-translate-y-1 hover:-rotate-1 hover:text-ink hover:shadow-[8px_8px_0_var(--course)] focus-visible:-translate-y-1 focus-visible:shadow-[8px_8px_0_var(--course)] active:translate-x-1 active:translate-y-1 active:shadow-none",
        className,
      )}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex h-10 min-w-12 -rotate-3 items-center justify-center rounded-10 border-2 border-ink bg-(--course) px-3 text-15 font-extrabold tracking-[0.04em] text-white shadow-[3px_3px_0_var(--color-ink)] transition-transform duration-300 ease-out-soft group-hover:rotate-3">
          {course.code}
        </span>
        <span className="rounded-full border-2 border-ink px-2.5 py-0.5 text-11 font-extrabold tracking-[0.08em] uppercase">
          {kindLabel(course.kind)}
        </span>
      </span>

      <span className="mt-5 text-19 leading-snug font-extrabold tracking-[-0.01em]">{course.title}</span>
      <span className="mt-2 line-clamp-2 flex-1 text-15 leading-relaxed text-muted">{course.description}</span>

      <span className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-canvas px-3 py-1 text-13 font-bold">
          <Icon name="clock" size={14} strokeWidth={2.4} />
          {course.duration || "[Duration]"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-canvas px-3 py-1 text-13 font-bold">
          <Icon name="card" size={14} strokeWidth={2.4} />
          {feeLabel(course.fee)}
        </span>
      </span>

      <span className="mt-5 flex items-center justify-between border-t-2 border-dashed border-ink/20 pt-4 text-15 font-extrabold">
        View course
        <span className="flex size-10 items-center justify-center rounded-full border-2 border-ink bg-ink text-white transition-[background-color,color,rotate] duration-300 ease-out-soft group-hover:-rotate-45 group-hover:bg-sun group-hover:text-ink">
          <Icon name="arrowRight" size={18} strokeWidth={2.4} />
        </span>
      </span>
    </Link>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-18 border-2 border-ink/15 bg-white p-6" aria-hidden="true">
      <span className="flex justify-between">
        <span className="skeleton size-10 rounded-10" />
        <span className="skeleton h-3 w-24 rounded-8" />
      </span>
      <span className="skeleton mt-4 h-5 w-3/4 rounded-8" />
      <span className="skeleton h-4 w-full rounded-8" />
      <span className="skeleton h-4 w-5/6 rounded-8" />
      <span className="skeleton mt-4 h-10 w-full rounded-8" />
    </div>
  );
}
