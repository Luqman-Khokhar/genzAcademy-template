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
        "course-card group relative flex flex-col overflow-hidden rounded-16 border border-line bg-white p-6 text-ink no-underline transition-[transform,box-shadow,border-color] duration-400 ease-out-soft hover:-translate-y-1 hover:border-(--course)/35 hover:text-ink hover:shadow-[0_22px_44px_-26px_color-mix(in_oklab,var(--course)_55%,transparent)] focus-visible:-translate-y-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.75 origin-left scale-x-[0.18] bg-(--course) transition-transform duration-500 ease-out-soft group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-10 bg-(--course)/10 px-2.5 text-13 font-extrabold tracking-[0.04em] text-(--course) transition-colors duration-300 group-hover:bg-(--course) group-hover:text-white">
          {course.code}
        </span>
        <span className="text-12 font-bold tracking-[0.08em] text-muted uppercase">{kindLabel(course.kind)}</span>
      </span>

      <span className="mt-6 text-19 leading-snug font-extrabold tracking-[-0.01em]">{course.title}</span>
      <span className="mt-2 line-clamp-2 flex-1 text-15 leading-relaxed text-muted">{course.description}</span>

      <span className="mt-6 grid grid-cols-2 gap-4 border-t border-line-soft pt-4">
        <span className="flex flex-col gap-0.5">
          <span className="text-12 font-semibold text-subtle">Duration</span>
          <span className="text-sm font-bold text-body">{course.duration || "[Duration]"}</span>
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-12 font-semibold text-subtle">Fee</span>
          <span className="text-sm font-bold text-body">{feeLabel(course.fee)}</span>
        </span>
      </span>

      <span className="mt-5 flex items-center justify-between text-sm font-bold text-brand">
        View course
        <span className="flex size-9 items-center justify-center rounded-full border border-line text-brand transition-[background-color,border-color,color] duration-300 group-hover:border-(--course) group-hover:bg-(--course) group-hover:text-white">
          <Icon name="arrowRight" size={16} strokeWidth={2.2} className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-16 border border-line bg-white p-6" aria-hidden="true">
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
