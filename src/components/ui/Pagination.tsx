"use client";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPage: (page: number) => void;
  label?: string;
}

export function Pagination({ page, totalPages, onPage, label = "Pages" }: PaginationProps) {
  const step =
    "inline-flex h-11.5 items-center gap-1.5 rounded-12 border-[1.5px] border-line-strong bg-white px-4 text-sm font-bold transition-[border-color,color,transform] duration-200 enabled:hover:-translate-y-0.5 enabled:hover:border-brand enabled:hover:text-brand disabled:cursor-default disabled:text-subtle";
  return (
    <nav aria-label={label} className="mt-4 flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={step} disabled={page === 1} onClick={() => onPage(page - 1)} aria-label="Previous page">
        <Icon name="chevronLeft" strokeWidth={2.4} />
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
        const on = n === page;
        return (
          <button
            key={n}
            type="button"
            onClick={() => onPage(n)}
            aria-label={`Page ${n}`}
            aria-current={on ? "page" : undefined}
            className={cn(
              "size-11.5 rounded-12 border-[1.5px] text-15 font-extrabold transition-[border-color,color,transform] duration-200 active:scale-95",
              on ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-ink hover:-translate-y-0.5 hover:border-brand hover:text-brand",
            )}
          >
            {n}
          </button>
        );
      })}
      <button type="button" className={step} disabled={page === totalPages} onClick={() => onPage(page + 1)} aria-label="Next page">
        Next
        <Icon name="chevronRight" strokeWidth={2.4} />
      </button>
    </nav>
  );
}
