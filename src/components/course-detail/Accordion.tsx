"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  key: string;
  title: ReactNode;
  subtitle?: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Numbered badges (course outline) or a plus toggle (FAQ). */
  variant: "numbered" | "faq";
  defaultOpen?: number;
}

/** Single-open disclosure list. */
export function Accordion({ items, variant, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const numbered = variant === "numbered";

  return (
    <div className={cn(numbered ? "card overflow-hidden" : "flex flex-col gap-2.5")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div
            key={item.key}
            className={cn(
              numbered ? i > 0 && "border-t border-line-soft" : "overflow-hidden rounded-16 border border-line bg-white",
            )}
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={cn(
                  "flex w-full items-center gap-4 border-0 bg-white text-left text-ink transition-colors duration-200 hover:bg-canvas",
                  numbered ? "px-6 py-5" : "justify-between px-5.5 py-4.5 text-base font-bold",
                )}
              >
                {numbered ? (
                  <>
                    <span
                      className={cn(
                        "flex size-10 flex-none items-center justify-center rounded-12 text-sm font-extrabold transition-colors duration-250",
                        isOpen ? "bg-brand text-white" : "bg-brand-100 text-brand",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex flex-1 flex-col gap-0.5">
                      <span className="text-17 font-extrabold">{item.title}</span>
                      {item.subtitle && <span className="text-sm font-normal text-muted">{item.subtitle}</span>}
                    </span>
                    <Icon
                      name="chevronDown"
                      size={22}
                      strokeWidth={2.2}
                      className={cn("flex-none text-brand transition-transform duration-300 ease-out-soft", isOpen && "rotate-180")}
                    />
                  </>
                ) : (
                  <>
                    {item.title}
                    <span
                      className={cn(
                        "flex size-8 flex-none items-center justify-center rounded-full transition-[background-color,color,transform] duration-300",
                        isOpen ? "rotate-45 bg-brand text-white" : "bg-brand-100 text-brand",
                      )}
                    >
                      <Icon name="plus" size={16} strokeWidth={2.6} />
                    </span>
                  </>
                )}
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!isOpen} className="animate-fade">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
