"use client";

import { useState, useTransition, type FormEvent } from "react";
import { changePasswordAction } from "@/lib/actions/auth";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";

const FIELDS = [
  { name: "current", label: "Current password", autoComplete: "current-password" },
  { name: "next", label: "New password", autoComplete: "new-password", hint: "At least 8 characters." },
  { name: "confirm", label: "Confirm new password", autoComplete: "new-password" },
] as const;

export function PasswordForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, start] = useTransition();
  const dispatch = useAppDispatch();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input = {
      current: String(fd.get("current") ?? ""),
      next: String(fd.get("next") ?? ""),
      confirm: String(fd.get("confirm") ?? ""),
    };
    start(async () => {
      const res = await changePasswordAction(input);
      if (res.ok) {
        setErrors({});
        form.reset();
        dispatch(showToast(res.message ?? "Password updated"));
      } else {
        setErrors(res.fieldErrors ?? { form: res.error });
      }
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      {FIELDS.map((f) => {
        const error = errors[f.name];
        const hintId = `${f.name}-hint`;
        return (
          <div key={f.name} className="flex flex-col gap-2">
            <label htmlFor={`pw-${f.name}`} className="field-label">
              {f.label}
            </label>
            <input
              id={`pw-${f.name}`}
              name={f.name}
              type="password"
              autoComplete={f.autoComplete}
              aria-invalid={!!error || undefined}
              aria-describedby={error ? `${f.name}-err` : "hint" in f ? hintId : undefined}
              className="field-input"
            />
            {error ? (
              <span id={`${f.name}-err`} className="field-error">
                {error}
              </span>
            ) : (
              "hint" in f && (
                <span id={hintId} className="text-13 text-muted">
                  {f.hint}
                </span>
              )
            )}
          </div>
        );
      })}
      {errors.form && (
        <span role="alert" className="field-error">
          {errors.form}
        </span>
      )}
      <button type="submit" disabled={pending} className="btn-brand h-12 self-start rounded-12 px-5.5 text-15">
        {pending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
