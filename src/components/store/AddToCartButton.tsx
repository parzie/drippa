"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";
import type { Product } from "@/types/database";

interface AddToCartButtonProps {
  product: Product;
  locale: string;
}

export default function AddToCartButton({ product, locale }: AddToCartButtonProps) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 0;

  const name = locale === "es" ? product.name_es : product.name_en;
  const price = locale === "es" ? product.price_cop : product.price_usd;
  const currency = locale === "es" ? "cop" : "usd";

  function handleAdd() {
    if (outOfStock || added) return;
    add({
      id: product.id,
      slug: product.slug,
      name,
      price,
      currency,
      image: product.images[0] ?? "",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      onClick={handleAdd}
      disabled={outOfStock}
      style={{
        width: "100%",
        height: "52px",
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.72rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        border: "none",
        cursor: outOfStock ? "not-allowed" : "pointer",
        transition: "background 0.3s ease, color 0.3s ease",
        background: outOfStock
          ? "#1E1E1E"
          : added
          ? "#C9983A"
          : "#F5F0E8",
        color: outOfStock
          ? "#A89F92"
          : added
          ? "#0C0C0C"
          : "#0C0C0C",
      }}
    >
      {outOfStock
        ? "— Sold Out"
        : added
        ? "✓ Added to Cart"
        : "Add to Cart"}
    </button>
  );
}
