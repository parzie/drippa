"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { useCart } from "@/store/cart";
import { logout } from "@/app/actions/auth";
import { ShoppingBag } from "lucide-react";

interface NavbarProps {
  userEmail?: string | null;
}

export default function Navbar({ userEmail }: NavbarProps) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const tAuth = useTranslations("auth");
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

          {userEmail ? (
            <div className="flex items-center gap-6">
              <span className="font-mono text-[0.62rem] tracking-[0.1em] text-cream-muted max-w-[160px] truncate hidden sm:block">
                {userEmail}
              </span>
              <form action={logout.bind(null, locale)}>
                <button
                  type="submit"
                  className="font-sans text-[0.8rem] tracking-[0.15em] uppercase text-cream-muted bg-transparent border-0 cursor-pointer transition-colors duration-200 hover:text-cream p-0"
                >
                  {tAuth("logout")}
                </button>
              </form>
            </div>
          ) : (
            <NavLink href={`/${locale}/auth/login`} label={t("login")} />
          )}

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
      <ShoppingBag size={14} strokeWidth={1.5} />
      {cartLabel.toUpperCase()}
      {count > 0 && (
        <span className="font-mono text-[0.6rem] bg-gold text-ink rounded-full w-4 h-4 flex items-center justify-center ml-0.5">
          {count}
        </span>
      )}
    </Link>
  );
}

function LangToggle({ locale }: { locale: string }) {
  const pathname = usePathname();
  const other = locale === "en" ? "es" : "en";
  const href = `/${other}${pathname.slice(`/${locale}`.length)}`;
  return (
    <Link
      href={href}
      className="font-mono text-[0.65rem] tracking-[0.15em] text-cream-muted no-underline uppercase transition-colors duration-200 hover:text-gold"
    >
      {other}
    </Link>
  );
}
