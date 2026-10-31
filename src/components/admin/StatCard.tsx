import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function StatCard({ label, value, valueClassName }: { label: string; value: ReactNode; valueClassName?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-16 border border-line-strong bg-white px-5 py-4.5">
      <span className="text-sm text-muted">{label}</span>
      <span className={cn("text-3xl font-extrabold", valueClassName)}>{value}</span>
    </div>
  );
}
