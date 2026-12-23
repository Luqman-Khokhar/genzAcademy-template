"use client";

import { useActionState, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { loginAction, type LoginState } from "@/lib/actions/auth";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";

export function LoginForm({ demo }: { demo: { email: string; password: string } | null }) {
  const params = useSearchParams();
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAction, undefined);
  const [showPw, setShowPw] = useState(false);
  const dispatch = useAppDispatch();
  const loggedOut = params.get("loggedOut") === "1";

  useEffect(() => {
    if (loggedOut) dispatch(showToast("You've been logged out", "info"));
  }, [loggedOut, dispatch]);

  const emailError = state?.fieldErrors?.email;
  const passwordError = state?.fieldErrors?.password;

  return (
    <form
      action={formAction}
      aria-labelledby="signin-h"
      noValidate
      className="flex w-full max-w-105 animate-rise flex-col gap-5 rounded-24 border border-line-strong bg-white p-7 sm:p-9"
    >
      <input type="hidden" name="next" value={params.get("next") ?? ""} />
      <div className="flex flex-col gap-1.5">
        <h2 id="signin-h" className="m-0 text-26 font-extrabold text-brand">
          Sign in
        </h2>
        <p className="m-0 text-15 text-muted">{demo ? "Demo account is filled in. Just press Sign in." : "For teachers and admins only."}</p>
      </div>

      {state?.error && (
        <p role="alert" className="m-0 flex items-start gap-2.5 rounded-12 bg-danger-100 px-3.5 py-3 text-sm font-semibold text-danger">
          <Icon name="alert" className="mt-px flex-none" />
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="em" className="field-label">
          Email
        </label>
        <input
          id="em"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="name@example.com"
          defaultValue={state?.email ?? demo?.email}
          required
          aria-invalid={!!emailError}
          aria-describedby={emailError ? "em-err" : undefined}
          className="field-input h-12.5"
        />
        {emailError && (
          <span id="em-err" className="field-error">
            {emailError}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="pw" className="field-label">
            Password
          </label>
          <span className="text-13 text-muted">Forgot it? Ask another admin.</span>
        </div>
        <div className="relative">
          <input
            id="pw"
            name="password"
            type={showPw ? "text" : "password"}
            autoComplete="current-password"
            defaultValue={demo?.password}
            required
            aria-invalid={!!passwordError}
            aria-describedby={passwordError ? "pw-err" : undefined}
            className="field-input h-12.5 pr-14"
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? "Hide password" : "Show password"}
            aria-pressed={showPw}
            className="absolute top-0.75 right-1 flex size-11 items-center justify-center rounded-10 border-0 bg-transparent text-body hover:bg-canvas-admin"
          >
            <Icon name={showPw ? "eyeOff" : "eye"} size={20} />
          </button>
        </div>
        {passwordError && (
          <span id="pw-err" className="field-error">
            {passwordError}
          </span>
        )}
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-semibold">
        <input type="checkbox" name="remember" className="size-5 accent-brand" />
        Keep me signed in on this computer
      </label>

      <button type="submit" disabled={pending} className="btn-brand h-13 rounded-12 text-base">
        {pending ? (
          <>
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-[2.5px] border-white border-t-transparent" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <Icon name="arrowRight" strokeWidth={2.2} />
          </>
        )}
      </button>
    </form>
  );
}
