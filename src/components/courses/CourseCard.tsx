import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { feeLabel } from "@/lib/format";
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
      style={style}
      className={cn(
        "group card flex flex-col overflow-hidden text-ink no-underline transition-[transform,border-color] duration-300 ease-out-soft hover:-translate-y-1.5 hover:border-brand hover:text-ink",
        className,
      )}
    >
      {/* Band colour is per-course data set by admins. */}
      <span
        className="flex h-30 items-start justify-between px-6 py-5 transition-[filter] duration-300 group-hover:brightness-106 group-hover:saturate-115"
        style={{ backgroundColor: course.color }}
      >
        <span className="text-26 font-extrabold text-white">{course.code}</span>
        <span className="rounded-full bg-white px-3 py-1.5 text-12 font-bold text-brand">{course.kind}</span>
      </span>
      <span className="flex flex-1 flex-col gap-2.5 px-6 pt-5.5 pb-6">
        <span className="text-19 font-extrabold">{course.title}</span>
        <span className="flex-1 text-15 leading-relaxed text-muted">{course.description}</span>
        <span className="flex gap-4 border-t border-line-soft pt-2.5 text-13 font-semibold text-body">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="clock" size={16} />
            {course.duration || "[Duration]"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="card" size={16} />
            {feeLabel(course.fee)}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-15 font-bold text-sky">
          View details
          <Icon name="arrowRight" size={16} strokeWidth={2.2} className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1.25" />
        </span>
      </span>
    </Link>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="card flex flex-col overflow-hidden" aria-hidden="true">
      <span className="skeleton h-30" />
      <span className="flex flex-col gap-3 p-6">
        <span className="skeleton h-5 w-3/4 rounded-8" />
        <span className="skeleton h-4 w-full rounded-8" />
        <span className="skeleton h-4 w-5/6 rounded-8" />
        <span className="skeleton mt-3 h-4 w-1/2 rounded-8" />
      </span>
    </div>
  );
}
