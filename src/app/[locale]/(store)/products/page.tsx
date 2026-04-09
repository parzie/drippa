import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import ProductGrid from "@/components/store/ProductGrid";
import { mockProducts } from "@/lib/mock-products";
import type { Product } from "@/types/database";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("products") };
}

async function getProducts(): Promise<Product[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return mockProducts;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  } catch {
    return mockProducts;
  }
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-ink">
      <div className="max-w-[1400px] mx-auto px-8 pt-12 pb-px flex items-end justify-between border-b border-ink-raised mb-px">
        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold m-0 mb-2">
            — Collection
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal italic text-cream m-0 leading-none tracking-[-0.01em]">
            {t("products")}
          </h1>
        </div>
        <span className="font-mono text-[0.7rem] tracking-[0.1em] text-cream-muted text-right">
          {products.length.toString().padStart(2, "0")} items
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto">
        <ProductGrid products={products} locale={locale} />
      </div>
    </div>
  );
}
