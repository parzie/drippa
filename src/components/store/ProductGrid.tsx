import { getTranslations } from "next-intl/server";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/database";

interface ProductGridProps {
  products: Product[];
  locale: string;
}

export default async function ProductGrid({ products, locale }: ProductGridProps) {
  const t = await getTranslations({ locale, namespace: "collection" });

  if (products.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-8 py-16">
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-ink-border" />
        <p className="font-display text-[2.5rem] font-normal italic text-cream m-0 text-center">
          {t("comingSoon")}
        </p>
        <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-cream-muted m-0">
          {t("stayTuned")}
        </p>
        <div className="w-px h-20 bg-gradient-to-t from-transparent to-ink-border" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink [grid-auto-rows:340px] sm:[grid-auto-rows:340px] [&>*:first-child]:[grid-row:span_2]">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} locale={locale} index={index} />
      ))}
    </div>
  );
}
