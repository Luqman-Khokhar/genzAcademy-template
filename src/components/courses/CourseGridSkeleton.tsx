import { CourseCardSkeleton } from "@/components/courses/CourseCard";
import { cn } from "@/lib/cn";

export function CourseGridSkeleton({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-9", className)} role="status" aria-label="Loading courses">
      <div className="skeleton h-10 w-80 max-w-full rounded-12" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-6">
        {Array.from({ length: count }, (_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
