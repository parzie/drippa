import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { register } from "@/app/actions/auth";
import AuthForm from "@/components/auth/AuthForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  return { title: t("register") };
}

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AuthForm action={register} locale={locale} mode="register" />;
}
