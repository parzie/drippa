import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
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
  return { title: locale === "es" ? product.name_es : product.name_en };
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

  const name = locale === "es" ? product.name_es : product.name_en;
  const description = locale === "es" ? product.description_es : product.description_en;
  const price = locale === "es" ? product.price_cop : product.price_usd;
  const formattedPrice =
    locale === "es"
      ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price)
      : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

  return (
    <div style={{ minHeight: "100vh", background: "#0C0C0C" }}>
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "2rem",
          display: "grid",
          gridTemplateColumns: "55fr 45fr",
          gap: "4rem",
          alignItems: "start",
        }}
        className="product-detail-grid"
      >
        {/* Left — image gallery */}
        <div style={{ position: "sticky", top: "84px" }}>
          <ProductImageGallery images={product.images} name={name} />
        </div>

        {/* Right — product info */}
        <div
          style={{
            paddingTop: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          {/* Breadcrumb */}
          <p
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C9983A",
              margin: 0,
            }}
          >
            — {locale === "es" ? "Colección" : "Collection"}
          </p>

          {/* Name */}
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.1,
              color: "#F5F0E8",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            {name}
          </h1>

          {/* Price */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "1rem" }}>
            <span
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "1.25rem",
                letterSpacing: "0.05em",
                color: "#F5F0E8",
              }}
            >
              {formattedPrice}
            </span>
            {product.stock > 0 && product.stock <= 5 && (
              <span
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#C9983A",
                }}
              >
                {product.stock} {locale === "es" ? "disponibles" : "left"}
              </span>
            )}
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "#1E1E1E" }} />

          {/* Description */}
          {description && (
            <p
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "0.9rem",
                lineHeight: 1.75,
                color: "#A89F92",
                margin: 0,
                fontWeight: 300,
              }}
            >
              {description}
            </p>
          )}

          {/* Add to cart */}
          <AddToCartButton product={product} locale={locale} />

          {/* Stock / availability note */}
          <p
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#2A2A2A",
              margin: 0,
              textAlign: "center",
            }}
          >
            {product.stock > 0
              ? locale === "es"
                ? "Envío gratuito en compras sobre $200.000 COP"
                : "Free shipping on orders over $50 USD"
              : ""}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .product-detail-grid > div:first-child {
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
}
