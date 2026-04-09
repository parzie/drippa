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
      className="fixed top-0 left-0 right-0 z-50 transition-[background,border-color,backdrop-filter] duration-400 border-b"
      style={{
        background: scrolled ? "rgba(12,12,12,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderColor: scrolled ? "#2A2A2A" : "transparent",
      }}
    >
      <nav className="max-w-[1400px] mx-auto px-8 h-16 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="font-display text-[1.75rem] font-semibold tracking-[0.12em] text-cream uppercase no-underline"
        >
          Drippa
        </Link>

        <div className="flex items-center gap-10">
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
      className="font-sans text-[0.8rem] tracking-[0.15em] uppercase text-cream-muted no-underline transition-colors duration-200 hover:text-cream"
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
      className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.1em] text-cream no-underline border border-ink-border px-[0.85rem] py-[0.4rem] transition-colors duration-200 hover:border-gold hover:text-gold"
    >
      <CartIcon />
      {cartLabel.toUpperCase()}
      {count > 0 && (
        <span className="font-mono text-[0.6rem] bg-gold text-ink rounded-full w-4 h-4 flex items-center justify-center ml-0.5">
          {count}
        </span>
      )}
    </Link>
  );
}

function CartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
      className="font-mono text-[0.65rem] tracking-[0.15em] text-cream-muted no-underline uppercase transition-colors duration-200 hover:text-gold"
    >
      {other}
    </Link>
  );
}
