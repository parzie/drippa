import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { forgotPassword } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  return { title: t("forgotPassword") };
}

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AuthForm action={forgotPassword} locale={locale} mode="forgot-password" />;
}
