"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCart } from "@/store/cart";
import { getLocaleConfig } from "@/lib/locale-config";
import type { Product } from "@/types/database";

interface AddToCartButtonProps {
  product: Product;
  locale: string;
}

export default function AddToCartButton({ product, locale }: AddToCartButtonProps) {
  const t = useTranslations("product");
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 0;

  const cfg = getLocaleConfig(locale);
  const name = product[cfg.nameField];
  const price = product[cfg.priceField];
  const { currency } = cfg;

  function handleAdd() {
    if (outOfStock || added) return;
    add({ id: product.id, slug: product.slug, name, price, currency, image: product.images[0] ?? "" });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      onClick={handleAdd}
      disabled={outOfStock}
      className={[
        "w-full h-[52px] font-mono text-[0.72rem] tracking-[0.2em] uppercase border-none transition-colors duration-300",
        outOfStock
          ? "bg-ink-raised text-cream-muted cursor-not-allowed"
          : added
          ? "bg-gold text-ink cursor-pointer"
          : "bg-cream text-ink cursor-pointer hover:bg-gold",
      ].join(" ")}
    >
      {outOfStock ? t("soldOut") : added ? t("added") : t("addToCart")}
    </button>
  );
}
