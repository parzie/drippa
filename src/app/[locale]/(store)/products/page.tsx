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
    <div style={{ minHeight: "100vh", background: "#0C0C0C" }}>
      {/* Page header */}
      <div
        style={{
          padding: "3rem 2rem 2rem",
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: "1px solid #1E1E1E",
          marginBottom: "1px",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#C9983A",
              margin: 0,
              marginBottom: "0.5rem",
            }}
          >
            — Collection
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#F5F0E8",
              margin: 0,
              lineHeight: 1,
              letterSpacing: "-0.01em",
            }}
          >
            {t("products")}
          </h1>
        </div>

        <div
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.1em",
            color: "#A89F92",
            textAlign: "right",
          }}
        >
          <span style={{ display: "block" }}>
            {products.length.toString().padStart(2, "0")} items
          </span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <ProductGrid products={products} locale={locale} />
      </div>
    </div>
  );
}
