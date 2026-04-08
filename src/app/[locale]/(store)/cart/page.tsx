import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import CartView from "@/components/store/CartView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cart" });
  return { title: t("title") };
}

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <div style={{ minHeight: "100vh", background: "#0C0C0C" }}>
      <CartView locale={locale} />
    </div>
  );
}
