"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";

interface CartViewProps {
  locale: string;
}

export default function CartView({ locale }: CartViewProps) {
  const { items, increment, decrement, remove, total, count } = useCart();
  const currency = locale === "es" ? "cop" : "usd";
  const cartItems = items.filter((i) => i.currency === currency);

  const formatPrice = (amount: number) =>
    locale === "es"
      ? new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
          maximumFractionDigits: 0,
        }).format(amount)
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount);

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const freeShippingThreshold = locale === "es" ? 200000 : 50;
  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold;

  if (cartItems.length === 0) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2rem",
          padding: "4rem 2rem",
          animation: "fadeUp 0.5s ease both",
        }}
      >
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, transparent, #2A2A2A)" }} />
        <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontStyle: "italic", fontWeight: 400, color: "#F5F0E8", margin: 0, textAlign: "center" }}>
          {locale === "es" ? "Tu selección está vacía" : "Your selection is empty"}
        </p>
        <Link
          href={`/${locale}/products`}
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.65rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#C9983A",
            textDecoration: "none",
            borderBottom: "1px solid rgba(201,152,58,0.3)",
            paddingBottom: "2px",
            transition: "border-color 0.2s",
          }}
        >
          {locale === "es" ? "Explorar colección" : "Browse collection"} →
        </Link>
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to top, transparent, #2A2A2A)" }} />

        <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }`}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "3rem 2rem 6rem",
        animation: "fadeUp 0.5s ease both",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "3rem", borderBottom: "1px solid #1E1E1E", paddingBottom: "1.5rem" }}>
        <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#C9983A", margin: "0 0 0.5rem" }}>
          — {locale === "es" ? "Tu selección" : "Your selection"}
        </p>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h1 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, fontStyle: "italic", color: "#F5F0E8", margin: 0 }}>
            {locale === "es" ? "Carrito" : "Cart"}
          </h1>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.7rem", letterSpacing: "0.1em", color: "#A89F92" }}>
            {String(count()).padStart(2, "0")} {locale === "es" ? "piezas" : "pieces"}
          </span>
        </div>
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {cartItems.map((item, index) => (
          <div
            key={item.id}
            style={{
              display: "grid",
              gridTemplateColumns: "72px 1fr auto",
              gap: "1.5rem",
              alignItems: "center",
              padding: "1.5rem 0",
              borderBottom: "1px solid #1E1E1E",
              animation: `fadeUp 0.4s ease ${index * 60}ms both`,
            }}
          >
            {/* Thumbnail */}
            <Link href={`/${locale}/products/${item.slug}`}>
              <div style={{ position: "relative", width: "72px", aspectRatio: "3/4", overflow: "hidden", background: "#141414", flexShrink: 0 }}>
                {item.image ? (
                  <Image src={item.image} alt={item.name} fill sizes="72px" style={{ objectFit: "cover" }} />
                ) : (
                  <div style={{ position: "absolute", inset: 0, background: "#1E1E1E" }} />
                )}
              </div>
            </Link>

            {/* Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link
                href={`/${locale}/products/${item.slug}`}
                style={{ textDecoration: "none" }}
              >
                <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.3rem", fontWeight: 500, color: "#F5F0E8", margin: 0, lineHeight: 1.2 }}>
                  {item.name}
                </p>
              </Link>

              {/* Quantity stepper */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <button
                  onClick={() => decrement(item.id)}
                  style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.9rem", color: "#A89F92", background: "none", border: "none", cursor: "pointer", padding: "0 4px", lineHeight: 1, transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#F5F0E8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#A89F92")}
                >
                  −
                </button>
                <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.75rem", letterSpacing: "0.1em", color: "#F5F0E8", minWidth: "1.5rem", textAlign: "center" }}>
                  {String(item.quantity).padStart(2, "0")}
                </span>
                <button
                  onClick={() => increment(item.id)}
                  style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.9rem", color: "#A89F92", background: "none", border: "none", cursor: "pointer", padding: "0 4px", lineHeight: 1, transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#F5F0E8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#A89F92")}
                >
                  +
                </button>
                <span style={{ width: "1px", height: "12px", background: "#2A2A2A", margin: "0 0.25rem" }} />
                <button
                  onClick={() => remove(item.id)}
                  style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#2A2A2A", background: "none", border: "none", cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#A89F92")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#2A2A2A")}
                >
                  {locale === "es" ? "Eliminar" : "Remove"}
                </button>
              </div>
            </div>

            {/* Line total */}
            <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.85rem", letterSpacing: "0.05em", color: "#F5F0E8", margin: 0, textAlign: "right", whiteSpace: "nowrap" }}>
              {formatPrice(item.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div style={{ marginTop: "3rem", display: "flex", flexDirection: "column", gap: "0", maxWidth: "400px", marginLeft: "auto" }}>
        {/* Gold divider */}
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, #C9983A, transparent)", marginBottom: "2rem" }} />

        {/* Subtotal */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.75rem" }}>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#A89F92" }}>
            {locale === "es" ? "Subtotal" : "Subtotal"}
          </span>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.9rem", letterSpacing: "0.05em", color: "#F5F0E8" }}>
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Shipping */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2rem" }}>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#A89F92" }}>
            {locale === "es" ? "Envío" : "Shipping"}
          </span>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.75rem", letterSpacing: "0.05em", color: qualifiesForFreeShipping ? "#C9983A" : "#A89F92" }}>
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
          style={{
            display: "block",
            width: "100%",
            padding: "1rem",
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            textAlign: "center",
            textDecoration: "none",
            background: "#F5F0E8",
            color: "#0C0C0C",
            transition: "background 0.3s ease, color 0.3s ease",
          }}
          onMouseEnter={e => { const el = e.currentTarget; el.style.background = "#C9983A"; el.style.color = "#0C0C0C"; }}
          onMouseLeave={e => { const el = e.currentTarget; el.style.background = "#F5F0E8"; el.style.color = "#0C0C0C"; }}
        >
          {locale === "es" ? "Proceder al pago" : "Proceed to checkout"} →
        </Link>

        {/* Continue shopping */}
        <Link
          href={`/${locale}/products`}
          style={{
            display: "block",
            textAlign: "center",
            marginTop: "1rem",
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#2A2A2A",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#A89F92")}
          onMouseLeave={e => (e.currentTarget.style.color = "#2A2A2A")}
        >
          ← {locale === "es" ? "Seguir comprando" : "Continue shopping"}
        </Link>
      </div>

      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }`}</style>
    </div>
  );
}
