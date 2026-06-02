import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "checkout" });
  return { title: t("successTitle") };
}

export default async function CheckoutSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  const { locale } = await params;
  const { order } = await searchParams;
  const t = await getTranslations({ locale, namespace: "checkout" });

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-8 py-24">
      <div className="flex flex-col items-center text-center gap-8 animate-[fadeUp_0.5s_ease_both] max-w-[480px] w-full">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-ink-border" />

        <div>
          <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-gold m-0 mb-3">
            — Drippa
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-normal italic text-cream m-0 leading-[1.1]">
            {t("successHeading")}
          </h1>
        </div>

        <p className="font-sans text-[0.9rem] text-cream-muted m-0 leading-relaxed">
          {t("successSub")}
        </p>

        {order && (
          <div className="border border-ink-raised px-6 py-4 w-full">
            <p className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-cream-muted m-0 mb-1">
              {t("orderId")}
            </p>
            <p className="font-mono text-[0.72rem] tracking-[0.1em] text-cream m-0 truncate">
              {order}
            </p>
          </div>
        )}

        <div className="w-px h-16 bg-gradient-to-t from-transparent to-ink-border" />

        <Link
          href={`/${locale}/products`}
          className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold no-underline border-b border-gold/30 pb-0.5 transition-[border-color] duration-200 hover:border-gold"
        >
          {t("continueShopping")} →
        </Link>
      </div>
    </div>
  );
}
