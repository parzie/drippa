import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getLocaleConfig } from "@/lib/locale-config";
import { createClient } from "@/lib/supabase/server";
import { mockProducts } from "@/lib/mock-products";
import ProductImageGallery from "@/components/store/ProductImageGallery";
import AddToCartButton from "@/components/store/AddToCartButton";
import type { Product } from "@/types/database";

async function getProduct(slug: string): Promise<Product | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .single();
    return data;
  } catch {
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Not Found" };
  const cfg = getLocaleConfig(locale);
  return { title: product[cfg.nameField] };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const [product, t] = await Promise.all([
    getProduct(slug),
    getTranslations({ locale, namespace: "product" }),
  ]);

  if (!product) notFound();

  const cfg = getLocaleConfig(locale);
  const name = product[cfg.nameField];
  const description = product[cfg.descriptionField];
  const formattedPrice = cfg.formatPrice(product[cfg.priceField]);

  return (
    <div className="min-h-screen bg-ink">
      <div className="max-w-[1400px] mx-auto p-8 grid gap-16 items-start md:grid-cols-[55fr_45fr] grid-cols-1">
        {/* Left — image gallery (sticky on desktop) */}
        <div className="md:sticky md:top-[84px]">
          <ProductImageGallery images={product.images} name={name} />
        </div>

        {/* Right — product info */}
        <div className="flex flex-col gap-8 pt-4">
          <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-gold m-0">
            — {t("collection")}
          </p>

          <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-normal italic leading-[1.1] text-cream m-0 tracking-[-0.01em]">
            {name}
          </h1>

          <div className="flex items-baseline gap-4">
            <span className="font-mono text-[1.25rem] tracking-[0.05em] text-cream">
              {formattedPrice}
            </span>
            {product.stock > 0 && product.stock <= 5 && (
              <span className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-gold">
                {t("stockLeft", { count: product.stock })}
              </span>
            )}
          </div>

          <div className="h-px bg-ink-raised" />

          {description && (
            <p className="font-sans text-[0.9rem] leading-[1.75] text-cream-muted m-0 font-light">
              {description}
            </p>
          )}

          <AddToCartButton product={product} locale={locale} />

          {product.stock > 0 && (
            <p className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-ink-border m-0 text-center">
              {t("freeShipping")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
