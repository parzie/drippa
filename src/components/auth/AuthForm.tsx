"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";

type ActionState = { error?: string; success?: string } | undefined;
type AuthAction = (_: ActionState, formData: FormData) => Promise<ActionState>;

interface AuthFormProps {
  action: AuthAction;
  locale: string;
  mode: "login" | "register" | "forgot-password";
}

export default function AuthForm({ action, locale, mode }: AuthFormProps) {
  const t = useTranslations("auth");
  const [state, formAction, pending] = useActionState(action, undefined);

  const isLogin = mode === "login";
  const isRegister = mode === "register";
  const isForgot = mode === "forgot-password";

  return (
    <div className="w-full max-w-[400px] animate-[fadeUp_0.5s_ease_both]">
      {/* Header */}
      <div className="mb-10 border-b border-ink-raised pb-6">
        <p className="font-mono text-[0.6rem] tracking-[0.25em] uppercase text-gold m-0 mb-2">
          — Drippa
        </p>
        <h1 className="font-display text-[2.5rem] font-normal italic text-cream m-0">
          {isLogin ? t("login") : isRegister ? t("register") : t("forgotPassword")}
        </h1>
      </div>

      {/* Feedback */}
      {state && "error" in state && state.error && (
        <p className="font-mono text-[0.7rem] tracking-[0.05em] text-red-400 mb-6 border border-red-400/20 bg-red-400/5 px-4 py-3">
          {t(state.error as Parameters<typeof t>[0])}
        </p>
      )}
      {state && "success" in state && state.success && (
        <p className="font-mono text-[0.7rem] tracking-[0.05em] text-gold mb-6 border border-gold/20 bg-gold/5 px-4 py-3">
          {t(state.success as Parameters<typeof t>[0])}
        </p>
      )}

      <form action={formAction} className="flex flex-col gap-5">
        <input type="hidden" name="locale" value={locale} />

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted">
            {t("email")}
          </label>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="bg-ink-surface border border-ink-raised text-cream font-sans text-[0.875rem] px-4 py-3 outline-none transition-colors duration-200 focus:border-gold placeholder:text-ink-border"
          />
        </div>

        {/* Password */}
        {!isForgot && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted">
                {t("password")}
              </label>
              {isLogin && (
                <Link
                  href={`/${locale}/auth/forgot-password`}
                  className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-ink-border no-underline transition-colors duration-200 hover:text-cream-muted"
                >
                  {t("forgotPassword")}
                </Link>
              )}
            </div>
            <input
              type="password"
              name="password"
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="bg-ink-surface border border-ink-raised text-cream font-sans text-[0.875rem] px-4 py-3 outline-none transition-colors duration-200 focus:border-gold"
            />
          </div>
        )}

        {/* Confirm password */}
        {isRegister && (
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted">
              {t("confirmPassword")}
            </label>
            <input
              type="password"
              name="confirmPassword"
              required
              autoComplete="new-password"
              className="bg-ink-surface border border-ink-raised text-cream font-sans text-[0.875rem] px-4 py-3 outline-none transition-colors duration-200 focus:border-gold"
            />
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full h-[52px] font-mono text-[0.72rem] tracking-[0.25em] uppercase bg-cream text-ink border-none cursor-pointer transition-colors duration-300 hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {pending
            ? "···"
            : isForgot
            ? t("sendResetLink")
            : isLogin
            ? t("login")
            : t("register")}
        </button>

        {/* Switch link */}
        <p className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-ink-border text-center m-0">
          {isLogin ? t("noAccount") : t("hasAccount")}{" "}
          <Link
            href={`/${locale}/auth/${isLogin ? "register" : "login"}`}
            className="text-cream-muted no-underline transition-colors duration-200 hover:text-gold"
          >
            {isLogin ? t("register") : t("login")}
          </Link>
        </p>
      </form>
    </div>
  );
}
