"use client";

import { cn } from "@/lib/cn";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  size?: "md" | "lg";
  disabled?: boolean;
}

export function Switch({ checked, onChange, label, size = "md", disabled }: SwitchProps) {
  const lg = size === "lg";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex flex-none rounded-full border-0 p-0.75 transition-colors duration-250 disabled:opacity-60",
        lg ? "h-7.5 w-13" : "h-6.5 w-11",
        checked ? "bg-leaf" : "bg-subtle",
      )}
    >
      <span
        className={cn(
          "block rounded-full bg-white transition-transform duration-300 ease-out-soft",
          lg ? "size-6" : "size-5",
          checked && (lg ? "translate-x-5.5" : "translate-x-4.5"),
        )}
      />
    </button>
  );
}
