"use client";

import { cn } from "@/lib/cn";
import { CATEGORY_FILTERS } from "@/lib/format";
import type { CourseCategory } from "@/types";

export type CategoryValue = "all" | CourseCategory;

interface CategoryFilterProps {
  value: CategoryValue;
  onChange: (value: CategoryValue) => void;
  /** Shows a count badge per option (catalogue style). */
  counts?: Record<CategoryValue, number>;
  variant?: "segmented" | "pills" | "sticker";
  allLabel?: string;
  label?: string;
}

export function CategoryFilter({
  value,
  onChange,
  counts,
  variant = "segmented",
  allLabel = "All",
  label = "Filter by category",
}: CategoryFilterProps) {
  const segmented = variant === "segmented";
  const sticker = variant === "sticker";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex flex-wrap gap-2",
        segmented && "rounded-14 border border-line bg-white p-1.5",
        sticker && "no-scrollbar max-md:-mx-6 max-md:flex-nowrap max-md:overflow-x-auto max-md:px-6 max-md:py-1.5",
      )}
    >
      {CATEGORY_FILTERS.map((opt) => {
        const on = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2.5 text-sm font-bold transition-colors duration-200 active:scale-97",
              sticker
                ? "shrink-0 rounded-full border-2 border-ink px-4.5 whitespace-nowrap transition-[background-color,color,box-shadow,translate]"
                : segmented
                  ? "rounded-10 px-4.5"
                  : "rounded-12 border-[1.5px] py-0 pr-2 pl-4.5",
              segmented && (on ? "bg-brand text-white" : "bg-transparent text-body hover:bg-brand-50"),
              variant === "pills" && (on ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-ink hover:bg-brand-100"),
              sticker &&
                (on
                  ? "-translate-y-0.5 bg-ink text-sun shadow-[3px_3px_0_var(--color-brand)]"
                  : "bg-white text-ink hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)]"),
            )}
          >
            {opt.value === "all" ? allLabel : opt.label}
            {counts && (
              <span
                className={cn(
                  "inline-flex h-7 min-w-7 items-center justify-center rounded-8 px-2 text-12",
                  on ? "bg-sun text-sun-ink" : "bg-brand-100 text-brand",
                )}
              >
                {counts[opt.value]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
