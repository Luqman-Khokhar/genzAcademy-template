"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** "center" dialog or right-hand "drawer". */
  variant?: "center" | "drawer";
}

/** Native <dialog> wrapper: focus trap, Esc to close and backdrop click come for free. */
export function Modal({ open, onClose, title, description, children, footer, variant = "center" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const drawer = variant === "drawer";

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-0 max-h-none max-w-full border-0 bg-white p-0 text-ink backdrop:bg-ink/45",
        drawer
          ? "fixed inset-y-0 right-0 left-auto h-dvh w-140 animate-[drawerIn_.45s_var(--ease-out-soft)_both]"
          : "fixed inset-0 m-auto h-fit max-h-[90dvh] w-[min(64rem,calc(100%-2rem))] animate-pop-in rounded-24",
      )}
    >
      <div className={cn("flex flex-col", drawer ? "h-full" : "max-h-[90dvh]")}>
        <div className="flex items-center justify-between gap-3 border-b border-line-soft px-6.5 py-5.5">
          <div className="flex flex-col gap-0.5">
            <h2 id="modal-title" className="m-0 text-xl font-extrabold text-brand">
              {title}
            </h2>
            {description && <span className="text-13 text-muted">{description}</span>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-11 flex-none items-center justify-center rounded-12 border-0 bg-canvas-admin text-ink hover:bg-brand-100"
          >
            <Icon name="close" size={20} strokeWidth={2.4} />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-4.5 overflow-y-auto px-6.5 py-6">{children}</div>
        {footer && <div className="flex justify-end gap-2.5 border-t border-line-soft px-6.5 py-4.5">{footer}</div>}
      </div>
    </dialog>
  );
}
