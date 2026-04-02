"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
  locale: string;
  index?: number;
}

export default function ProductCard({ product, locale, index = 0 }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const name = locale === "es" ? product.name_es : product.name_en;
  const price = locale === "es" ? product.price_cop : product.price_usd;
  const currency = locale === "es" ? "COP" : "USD";
  const isFeatured = index === 0;

  const formattedPrice =
    locale === "es"
      ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price)
      : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        gridRow: isFeatured ? "span 2" : "span 1",
        position: "relative",
        overflow: "hidden",
        background: "#141414",
        animationDelay: `${index * 80}ms`,
        animationFillMode: "both",
      }}
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: isFeatured ? "580px" : "340px",
          overflow: "hidden",
        }}
      >
        {product.images.length > 0 ? (
          <Image
            src={product.images[0]}
            alt={name}
            fill
            sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            style={{
              objectFit: "cover",
              transform: hovered ? "scale(1.04)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
            priority={index < 3}
          />
        ) : (
          <PlaceholderImage hovered={hovered} isFeatured={isFeatured} />
        )}

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: hovered
              ? "linear-gradient(to top, rgba(12,12,12,0.92) 0%, rgba(12,12,12,0.3) 50%, transparent 100%)"
              : "linear-gradient(to top, rgba(12,12,12,0.75) 0%, rgba(12,12,12,0.1) 50%, transparent 100%)",
            transition: "background 0.4s ease",
          }}
        />

        {/* Out of stock badge */}
        {product.stock === 0 && (
          <div
            style={{
              position: "absolute",
              top: "1rem",
              right: "1rem",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background: "rgba(12,12,12,0.8)",
              border: "1px solid #2A2A2A",
              color: "#A89F92",
              padding: "0.3rem 0.6rem",
            }}
          >
            Sold Out
          </div>
        )}

        {/* Featured label */}
        {isFeatured && (
          <div
            style={{
              position: "absolute",
              top: "1rem",
              left: "1rem",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C9983A",
              opacity: hovered ? 1 : 0.7,
              transition: "opacity 0.3s ease",
            }}
          >
            — Featured
          </div>
        )}

        {/* Product info */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "1.5rem",
            transform: hovered ? "translateY(0)" : "translateY(6px)",
            transition: "transform 0.4s ease",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: isFeatured ? "2rem" : "1.4rem",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#F5F0E8",
              margin: 0,
              marginBottom: "0.4rem",
              letterSpacing: "0.01em",
            }}
          >
            {name}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.8rem",
                letterSpacing: "0.05em",
                color: hovered ? "#C9983A" : "#A89F92",
                transition: "color 0.3s ease",
              }}
            >
              {formattedPrice}
            </span>

            {product.stock > 0 && product.stock <= 5 && (
              <span
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#C9983A",
                }}
              >
                {product.stock} left
              </span>
            )}
          </div>
        </div>

        {/* Hover border accent */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: hovered ? "1px solid rgba(201, 152, 58, 0.35)" : "1px solid transparent",
            transition: "border-color 0.4s ease",
            pointerEvents: "none",
          }}
        />
      </div>
    </Link>
  );
}

function PlaceholderImage({ hovered, isFeatured }: { hovered: boolean; isFeatured: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: hovered ? "#1E1E1E" : "#141414",
        transition: "background 0.4s ease",
      }}
    >
      <div
        style={{
          textAlign: "center",
          opacity: 0.2,
        }}
      >
        <svg
          width={isFeatured ? 48 : 32}
          height={isFeatured ? 48 : 32}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F5F0E8"
          strokeWidth="0.75"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21,15 16,10 5,21" />
        </svg>
      </div>
    </div>
  );
}
