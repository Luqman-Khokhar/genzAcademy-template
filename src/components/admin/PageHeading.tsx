import type { ReactNode } from "react";

export function PageHeading({ eyebrow, title, actions }: { eyebrow: string; title: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-sm text-muted">{eyebrow}</span>
        <h1 className="m-0 text-32 font-extrabold tracking-[-0.01em] text-brand">{title}</h1>
      </div>
      {actions}
    </div>
  );
}
