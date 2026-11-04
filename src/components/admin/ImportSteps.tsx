import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const STEPS = ["Upload sheet", "Review rows", "Publish diplomas"];

/** 0 = uploading, 1 = reviewing, 2 = published. */
export function ImportSteps({ step }: { step: 0 | 1 | 2 | 3 }) {
  return (
    <ol aria-label="Import progress" className="m-0 flex list-none flex-wrap gap-3 p-0">
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <li
            key={label}
            aria-current={active ? "step" : undefined}
            className={cn(
              "flex flex-[1_1_200px] items-center gap-3 rounded-14 bg-white px-4 py-3.5",
              active ? "border-2 border-brand px-3.75 py-3.25" : "border border-line-strong",
            )}
          >
            <span
              className={cn(
                "flex size-8 flex-none items-center justify-center rounded-full text-sm font-extrabold",
                done ? "bg-leaf text-white" : active ? "bg-brand text-white" : "bg-well text-body",
              )}
            >
              {done ? <Icon name="check" size={16} strokeWidth={3} /> : i + 1}
            </span>
            <span className="flex flex-col">
              <span className="text-15 font-bold">{label}</span>
              <span className="text-13 text-muted">{done ? "Done" : active ? "In progress" : "Next"}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
