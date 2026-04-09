"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";

interface CartViewProps {
  locale: string;
}

export default function CartView({ locale }: CartViewProps) {
  const { items, increment, decrement, remove, count } = useCart();
  const currency = locale === "es" ? "cop" : "usd";
  const cartItems = items.filter((i) => i.currency === currency);

  const formatPrice = (amount: number) =>
    locale === "es"
      ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(amount)
      : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const freeShippingThreshold = locale === "es" ? 200000 : 50;
  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-8 px-8 py-16 animate-[fadeUp_0.5s_ease_both]">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-ink-border" />
        <p className="font-display text-[2rem] italic font-normal text-cream m-0 text-center">
          {locale === "es" ? "Tu selección está vacía" : "Your selection is empty"}
        </p>
        <Link
          href={`/${locale}/products`}
          className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold no-underline border-b border-gold/30 pb-0.5 transition-[border-color] duration-200 hover:border-gold"
        >
          {locale === "es" ? "Explorar colección" : "Browse collection"} →
        </Link>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-ink-border" />
      </div>
    );
  }

  return (
    <div className="max-w-[960px] mx-auto px-8 pt-12 pb-24 animate-[fadeUp_0.5s_ease_both]">
      {/* Header */}
      <div className="mb-12 border-b border-ink-raised pb-6">
        <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-gold m-0 mb-2">
          — {locale === "es" ? "Tu selección" : "Your selection"}
        </p>
        <div className="flex items-baseline justify-between">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-normal italic text-cream m-0">
            {locale === "es" ? "Carrito" : "Cart"}
          </h1>
          <span className="font-mono text-[0.7rem] tracking-[0.1em] text-cream-muted">
            {String(count()).padStart(2, "0")} {locale === "es" ? "piezas" : "pieces"}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="flex flex-col">
        {cartItems.map((item, index) => (
          <div
            key={item.id}
            className="grid items-center gap-6 py-6 border-b border-ink-raised animate-[fadeUp_0.4s_ease_both]"
            style={{
              gridTemplateColumns: "72px 1fr auto",
              animationDelay: `${index * 60}ms`,
            }}
          >
            {/* Thumbnail */}
            <Link href={`/${locale}/products/${item.slug}`}>
              <div className="relative w-[72px] aspect-[3/4] overflow-hidden bg-ink-surface shrink-0">
                {item.image
                  ? <Image src={item.image} alt={item.name} fill sizes="72px" className="object-cover" />
                  : <div className="absolute inset-0 bg-ink-raised" />
                }
              </div>
            </Link>

            {/* Info */}
            <div className="flex flex-col gap-3">
              <Link href={`/${locale}/products/${item.slug}`} className="no-underline">
                <p className="font-display text-[1.3rem] font-medium text-cream m-0 leading-[1.2]">
                  {item.name}
                </p>
              </Link>

              {/* Quantity stepper */}
              <div className="flex items-center gap-4">
                <button onClick={() => decrement(item.id)} className="font-mono text-[0.9rem] text-cream-muted bg-transparent border-0 cursor-pointer px-1 leading-none transition-colors duration-200 hover:text-cream">
                  −
                </button>
                <span className="font-mono text-[0.75rem] tracking-[0.1em] text-cream min-w-[1.5rem] text-center">
                  {String(item.quantity).padStart(2, "0")}
                </span>
                <button onClick={() => increment(item.id)} className="font-mono text-[0.9rem] text-cream-muted bg-transparent border-0 cursor-pointer px-1 leading-none transition-colors duration-200 hover:text-cream">
                  +
                </button>
                <span className="w-px h-3 bg-ink-border mx-1" />
                <button onClick={() => remove(item.id)} className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-ink-border bg-transparent border-0 cursor-pointer transition-colors duration-200 hover:text-cream-muted">
                  {locale === "es" ? "Eliminar" : "Remove"}
                </button>
              </div>
            </div>

            {/* Line total */}
            <p className="font-mono text-[0.85rem] tracking-[0.05em] text-cream m-0 text-right whitespace-nowrap">
              {formatPrice(item.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-12 flex flex-col max-w-[400px] ml-auto">
        {/* Gold divider */}
        <div className="h-px mb-8 bg-gradient-to-r from-transparent via-gold to-transparent" />

        {/* Subtotal */}
        <div className="flex justify-between items-baseline mb-3">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-cream-muted">
            {locale === "es" ? "Subtotal" : "Subtotal"}
          </span>
          <span className="font-mono text-[0.9rem] tracking-[0.05em] text-cream">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between items-baseline mb-8">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-cream-muted">
            {locale === "es" ? "Envío" : "Shipping"}
          </span>
          <span className={`font-mono text-[0.75rem] tracking-[0.05em] ${qualifiesForFreeShipping ? "text-gold" : "text-cream-muted"}`}>
            {qualifiesForFreeShipping
              ? locale === "es" ? "Gratis" : "Free"
              : locale === "es"
              ? `Gratis desde ${formatPrice(freeShippingThreshold)}`
              : `Free over ${formatPrice(freeShippingThreshold)}`}
          </span>
        </div>

        {/* Checkout button */}
        <Link
          href={`/${locale}/checkout`}
          className="block w-full py-4 font-mono text-[0.72rem] tracking-[0.25em] uppercase text-center no-underline bg-cream text-ink transition-colors duration-300 hover:bg-gold"
        >
          {locale === "es" ? "Proceder al pago" : "Proceed to checkout"} →
        </Link>

        {/* Continue shopping */}
        <Link
          href={`/${locale}/products`}
          className="block text-center mt-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-ink-border no-underline transition-colors duration-200 hover:text-cream-muted"
        >
          ← {locale === "es" ? "Seguir comprando" : "Continue shopping"}
        </Link>
      </div>
    </div>
  );
}
