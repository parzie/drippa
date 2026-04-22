"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type ActionState = { error?: string; success?: string } | undefined;

export async function login(_: ActionState, formData: FormData): Promise<ActionState> {
  const locale = formData.get("locale") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "errorInvalidCredentials" };
  }

  redirect(`/${locale}/products`);
}

export async function register(_: ActionState, formData: FormData): Promise<ActionState> {
  const locale = formData.get("locale") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (password !== confirmPassword) {
    return { error: "errorPasswordMismatch" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/auth/callback`,
    },
  });

  if (error) {
    if (error.code === "user_already_exists") return { error: "errorEmailInUse" };
    return { error: "errorGeneric" };
  }

  return { success: "checkEmail" };
}

export async function forgotPassword(_: ActionState, formData: FormData): Promise<ActionState> {
  const locale = formData.get("locale") as string;
  const email = formData.get("email") as string;

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/auth/callback`,
  });

  // Always return success to avoid email enumeration
  return { success: "resetLinkSent" };
}

export async function logout(locale: string) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(`/${locale}/products`);
}
