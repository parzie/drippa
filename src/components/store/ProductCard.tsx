"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
  locale: string;
  index?: number;
}

export default function ProductCard({ product, locale, index = 0 }: ProductCardProps) {
  const name = locale === "es" ? product.name_es : product.name_en;
  const price = locale === "es" ? product.price_cop : product.price_usd;
  const isFeatured = index === 0;

  const formattedPrice =
    locale === "es"
      ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price)
      : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className={`group block no-underline text-inherit relative overflow-hidden bg-ink-surface animate-[fadeUp_0.6s_ease_both] ${isFeatured ? "row-span-2" : "row-span-1"}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image container */}
      <div className={`relative w-full h-full overflow-hidden ${isFeatured ? "min-h-[580px]" : "min-h-[340px]"}`}>
        {product.images.length > 0 ? (
          <Image
            src={product.images[0]}
            alt={name}
            fill
            sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
            priority={index < 3}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-ink-surface group-hover:bg-ink-raised transition-colors duration-400">
            <svg className="opacity-20" width={isFeatured ? 48 : 32} height={isFeatured ? 48 : 32} viewBox="0 0 24 24" fill="none" stroke="#F5F0E8" strokeWidth="0.75">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent group-hover:from-ink/92 group-hover:via-ink/30 transition-all duration-400" />

        {/* Out of stock badge */}
        {product.stock === 0 && (
          <div className="absolute top-4 right-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase bg-ink/80 border border-ink-border text-cream-muted px-[0.6rem] py-[0.3rem]">
            Sold Out
          </div>
        )}

        {/* Featured label */}
        {isFeatured && (
          <div className="absolute top-4 left-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-gold opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            — Featured
          </div>
        )}

        {/* Product info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-[6px] group-hover:translate-y-0 transition-transform duration-400">
          <p className={`font-display font-medium leading-[1.15] text-cream m-0 mb-[0.4rem] tracking-[0.01em] ${isFeatured ? "text-[2rem]" : "text-[1.4rem]"}`}>
            {name}
          </p>

          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.8rem] tracking-[0.05em] text-cream-muted group-hover:text-gold transition-colors duration-300">
              {formattedPrice}
            </span>

            {product.stock > 0 && product.stock <= 5 && (
              <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-gold">
                {product.stock} left
              </span>
            )}
          </div>
        </div>

        {/* Hover border accent */}
        <div className="absolute inset-0 border border-transparent group-hover:border-gold/35 transition-colors duration-400 pointer-events-none" />
      </div>
    </Link>
  );
}
