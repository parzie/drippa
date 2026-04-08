"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { useCart } from "@/store/cart";

export default function Navbar() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.4s ease, border-color 0.4s ease",
        background: scrolled ? "rgba(12, 12, 12, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2A2A2A" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 2rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href={`/${locale}`}
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "1.75rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: "#F5F0E8",
            textDecoration: "none",
            textTransform: "uppercase",
          }}
        >
          Drippa
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          <NavLink href={`/${locale}/products`} label={t("products")} />
          <NavLink href={`/${locale}/auth/login`} label={t("login")} />
          <CartButton locale={locale} cartLabel={t("cart")} />
          <LangToggle locale={locale} />
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      style={{
        fontFamily: "var(--font-outfit)",
        fontSize: "0.8rem",
        fontWeight: 400,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "#A89F92",
        textDecoration: "none",
        transition: "color 0.2s ease",
      }}
      onMouseEnter={(e) =>
        ((e.target as HTMLElement).style.color = "#F5F0E8")
      }
      onMouseLeave={(e) =>
        ((e.target as HTMLElement).style.color = "#A89F92")
      }
    >
      {label}
    </Link>
  );
}

function CartButton({ locale, cartLabel }: { locale: string; cartLabel: string }) {
  const count = useCart((s) => s.count());

  return (
    <Link
      href={`/${locale}/cart`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.7rem",
        letterSpacing: "0.1em",
        color: "#F5F0E8",
        textDecoration: "none",
        border: "1px solid #2A2A2A",
        padding: "0.4rem 0.85rem",
        transition: "border-color 0.2s ease, color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "#C9983A";
        el.style.color = "#C9983A";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "#2A2A2A";
        el.style.color = "#F5F0E8";
      }}
    >
      <CartIcon />
      {cartLabel.toUpperCase()}
      {count > 0 && (
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.6rem",
            background: "#C9983A",
            color: "#0C0C0C",
            borderRadius: "50%",
            width: "16px",
            height: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: "2px",
          }}
        >
          {count}
        </span>
      )}
    </Link>
  );
}

function CartIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function LangToggle({ locale }: { locale: string }) {
  const other = locale === "en" ? "es" : "en";

  return (
    <Link
      href={`/${other}/products`}
      style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.65rem",
        letterSpacing: "0.15em",
        color: "#A89F92",
        textDecoration: "none",
        textTransform: "uppercase",
        transition: "color 0.2s ease",
      }}
      onMouseEnter={(e) =>
        ((e.target as HTMLElement).style.color = "#C9983A")
      }
      onMouseLeave={(e) =>
        ((e.target as HTMLElement).style.color = "#A89F92")
      }
    >
      {other}
    </Link>
  );
}
