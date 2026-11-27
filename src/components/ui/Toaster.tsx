"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { dismissToast } from "@/store/uiSlice";

const TONE_ICON = {
  success: { name: "check", className: "text-mint" },
  info: { name: "link", className: "text-sun" },
  error: { name: "alert", className: "text-accent-300" },
} as const;

/** Global status toast, driven by the `ui.toast` slice. */
export function Toaster() {
  const toast = useAppSelector((s) => s.ui.toast);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch(dismissToast(toast.id)), 2600);
    return () => clearTimeout(t);
  }, [toast, dispatch]);

  return (
    <div role="status" aria-live="polite" data-toaster className="pointer-events-none fixed bottom-7 left-1/2 z-[70]">
      {toast && (
        <div
          key={toast.id}
          className="motion-toast inline-flex items-center gap-2.5 rounded-12 bg-ink px-4.5 py-3 text-sm font-semibold whitespace-nowrap text-white"
        >
          <Icon name={TONE_ICON[toast.tone].name} strokeWidth={2.6} className={TONE_ICON[toast.tone].className} />
          {toast.text}
        </div>
      )}
    </div>
  );
}
