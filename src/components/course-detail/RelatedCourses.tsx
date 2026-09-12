import Link from "next/link";
import { kindLabel } from "@/lib/format";
import type { CourseDTO } from "@/types";

export function RelatedCourses({ courses }: { courses: CourseDTO[] }) {
  if (courses.length === 0) return null;
  return (
    <section aria-labelledby="related" className="reveal mx-auto flex max-w-310 flex-col gap-6 px-6 pt-10 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="related" className="m-0 text-3xl font-extrabold tracking-[-0.01em] text-brand">
          You might also like
        </h2>
        <Link href="/courses" className="py-1.5 text-15 font-bold no-underline">
          All courses
        </Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5">
        {courses.map((c) => (
          <Link
            key={c.id}
            href={`/courses/${c.slug}`}
            className="card card-lift flex flex-col overflow-hidden rounded-18 text-ink no-underline hover:text-ink"
          >
            <span className="h-18 px-5.5 py-4.5 text-22 font-extrabold text-white" style={{ backgroundColor: c.color }}>
              {c.code}
            </span>
            <span className="flex flex-col gap-1 px-5.5 py-4.5">
              <span className="text-17 font-extrabold">{c.title}</span>
              <span className="text-sm text-muted">{kindLabel(c.kind)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
