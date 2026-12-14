"use client";

import { useState, type ReactNode } from "react";
import { CategoryFilter, type CategoryValue } from "@/components/courses/CategoryFilter";
import { CourseCard } from "@/components/courses/CourseCard";
import type { CourseDTO } from "@/types";

const PREVIEW_COUNT = 6;

/** Filterable grid of the first few courses per category. */
export function CoursesPreview({ courses, header }: { courses: CourseDTO[]; header: ReactNode }) {
  const [filter, setFilter] = useState<CategoryValue>("all");
  const shown = courses.filter((c) => filter === "all" || c.category === filter).slice(0, PREVIEW_COUNT);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {header}
        <CategoryFilter value={filter} onChange={setFilter} allLabel="All courses" label="Filter courses" variant="sticker" />
      </div>
      {shown.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-6">
          {shown.map((course, i) => (
            <CourseCard
              key={course.id}
              course={course}
              className="animate-pop-in"
              style={{ animationDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
      ) : (
        <p className="brutal m-0 rounded-20 bg-white p-10 text-center font-semibold text-ink">
          No courses in this category yet. Ask us on WhatsApp — we may be starting one soon.
        </p>
      )}
    </>
  );
}
