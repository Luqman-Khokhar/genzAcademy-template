"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel?: string;
  /** Toast text shown after copying; omit to only swap the label. */
  toast?: string;
  icon?: IconName;
  className?: string;
}

export function CopyButton({ value, label, copiedLabel = "Copied", toast, icon = "copy", className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (toast) dispatch(showToast(toast, "info"));
    } catch {
      dispatch(showToast("Couldn't copy. Select the text and copy it manually.", "error"));
    }
  };

  return (
    <button type="button" onClick={copy} className={cn("btn-outline", className)}>
      <Icon name={copied ? "check" : icon} />
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
