"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { AuthResult } from "@/lib/validation";

type AuthAction = (
  prev: AuthResult,
  formData: FormData,
) => Promise<AuthResult>;

const fieldClass =
  "w-full rounded-2xl border border-brand-100 bg-brand-50/40 px-5 py-3.5 text-plum outline-none transition placeholder:text-plum-soft/40 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export function AuthForm({
  mode,
  action,
}: {
  mode: "signin" | "signup";
  action: AuthAction;
}) {
  const [state, formAction, pending] = useActionState<AuthResult, FormData>(
    action,
    undefined,
  );
  const isSignup = mode === "signup";

  return (
    <form
      action={formAction}
      className="w-full rounded-3xl border border-brand-100 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(55,44,119,0.45)] sm:p-10"
    >
      <h1 className="text-2xl font-semibold text-plum">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-1 text-sm text-plum-soft">
        {isSignup
          ? "A few questions to personalize your projection."
          : "Sign in to pick up where you left off."}
      </p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-plum">
            Email
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-plum">
            Password
          </span>
          <input
            name="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            required
            minLength={8}
            placeholder="At least 8 characters"
            className={fieldClass}
          />
        </label>
      </div>

      {state?.error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-rose-600">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 w-full rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-60"
      >
        {pending
          ? "Please wait..."
          : isSignup
            ? "Create account"
            : "Sign in"}
      </button>

      <p className="mt-6 text-center text-sm text-plum-soft">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-medium text-brand hover:underline"
        >
          {isSignup ? "Sign in" : "Create one"}
        </Link>
      </p>
    </form>
  );
}
