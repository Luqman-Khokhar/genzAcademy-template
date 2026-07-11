"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { CategoryFilter, type CategoryValue } from "@/components/courses/CategoryFilter";
import { CourseCard } from "@/components/courses/CourseCard";
import { Pagination } from "@/components/ui/Pagination";
import { Icon } from "@/components/ui/Icon";
import type { CourseDTO } from "@/types";

const PER_PAGE = 12;

/**
 * Searchable, filterable, paginated course list.
 * Renders the hero (with the search box) and the results area together so they share state.
 */
export function CourseCatalog({ courses, intro }: { courses: CourseDTO[]; intro: ReactNode }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryValue>("all");
  const [page, setPage] = useState(1);
  const searchRef = useRef<HTMLInputElement>(null);

  const q = query.trim().toLowerCase();
  const bySearch = useMemo(
    () => courses.filter((c) => !q || `${c.title} ${c.description} ${c.code}`.toLowerCase().includes(q)),
    [courses, q],
  );
  const list = bySearch.filter((c) => cat === "all" || c.category === cat);
  const counts = {
    all: bySearch.length,
    diploma: bySearch.filter((c) => c.category === "diploma").length,
    pro: bySearch.filter((c) => c.category === "pro").length,
    short: bySearch.filter((c) => c.category === "short").length,
  };

  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const shown = list.slice(start, start + PER_PAGE);

  const countText =
    list.length === 0
      ? "Showing 0 courses"
      : list.length <= PER_PAGE
        ? `Showing ${list.length} course${list.length === 1 ? "" : "s"}`
        : `Showing ${start + 1}–${start + shown.length} of ${list.length} courses`;

  const reset = () => {
    setQuery("");
    setCat("all");
    setPage(1);
    searchRef.current?.focus();
  };

  const goTo = (n: number) => {
    setPage(n);
    searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-white">
        <div aria-hidden="true" className="ring-deco -top-75 -right-40 size-155 border-brand-600" />
        <div aria-hidden="true" className="ring-deco -top-50 -right-15 size-105 border-brand-600" />
        <div className="relative mx-auto flex max-w-310 animate-rise flex-col gap-5 px-6 pt-11 pb-16">
          {intro}
          <div className="mt-1.5 flex max-w-155 items-center gap-3 rounded-16 bg-white py-1.5 pr-1.5 pl-4.5">
            <Icon name="search" size={22} strokeWidth={2.2} className="flex-none text-muted" />
            <label htmlFor="course-search" className="sr-only">
              Search courses
            </label>
            <input
              ref={searchRef}
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search a course, like Excel or design"
              autoComplete="off"
              maxLength={80}
              className="h-13 min-w-0 flex-1 border-0 bg-transparent text-base text-ink outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={reset}
                aria-label="Clear search"
                className="flex size-11 flex-none items-center justify-center rounded-12 bg-canvas-admin text-body hover:bg-brand-100"
              >
                <Icon name="close" strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-310 px-6 pt-8 pb-20">
        <CatalogResults
          cat={cat}
          onCat={(c) => {
            setCat(c);
            setPage(1);
          }}
          counts={counts}
          countText={countText}
          shown={shown}
          query={query}
          onReset={reset}
          page={current}
          totalPages={totalPages}
          onPage={goTo}
        />
      </main>
    </>
  );
}

interface ResultsProps {
  cat: CategoryValue;
  onCat: (c: CategoryValue) => void;
  counts: Record<CategoryValue, number>;
  countText: string;
  shown: CourseDTO[];
  query: string;
  onReset: () => void;
  page: number;
  totalPages: number;
  onPage: (n: number) => void;
}

function CatalogResults({ cat, onCat, counts, countText, shown, query, onReset, page, totalPages, onPage }: ResultsProps) {
  return (
    <div className="flex flex-col gap-7">
      <CategoryFilter value={cat} onChange={onCat} counts={counts} variant="pills" />
      <p aria-live="polite" className="m-0 text-15 text-muted">
        {countText}
      </p>

      {shown.length > 0 ? (
        <>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-6">
            {shown.map((course, i) => (
              <CourseCard
                key={course.id}
                course={course}
                className="animate-pop-in"
                style={{ animationDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
          {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onPage={onPage} label="Course pages" />}
        </>
      ) : (
        <div className="animate-pop-in card flex flex-col items-center gap-3.5 rounded-24 px-6 py-14 text-center">
          <span className="flex size-16 items-center justify-center rounded-18 bg-brand-100 text-brand">
            <Icon name="search" size={30} />
          </span>
          <h2 className="m-0 text-2xl font-extrabold">
            {query ? `No course matches "${query}"` : "No courses in this category yet"}
          </h2>
          <p className="m-0 max-w-105 text-base leading-relaxed text-muted">
            Try a shorter word, or ask us on WhatsApp. We may be starting that course soon.
          </p>
          <button type="button" onClick={onReset} className="btn-outline mt-1.5 h-12 rounded-12 px-5.5 text-15">
            Show all courses
          </button>
        </div>
      )}
    </div>
  );
}
