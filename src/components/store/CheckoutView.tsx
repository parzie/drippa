"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useCart } from "@/store/cart";
import { placeOrder } from "@/app/actions/checkout";
import { getLocaleConfig, convertForDisplay } from "@/lib/locale-config";

type ActionState = { error?: string } | undefined;

interface CheckoutViewProps {
  locale: string;
  userEmail?: string;
}

const inputClass =
  "bg-ink-surface border border-ink-raised text-cream font-sans text-[0.875rem] px-4 py-3 outline-none transition-colors duration-200 focus:border-gold placeholder:text-ink-border";

const labelClass =
  "font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted";

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  defaultValue,
  required = false,
  colSpan = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  required?: boolean;
  colSpan?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2${colSpan ? " sm:col-span-2" : ""}`}>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        className={inputClass}
      />
    </div>
  );
}

export default function CheckoutView({ locale, userEmail }: CheckoutViewProps) {
  const t = useTranslations("checkout");
  const { items, count } = useCart();
  const cfg = getLocaleConfig(locale);
  const { formatPrice, freeShippingThreshold } = cfg;

  const boundAction = useMemo(
    () => placeOrder.bind(null, items, locale),
    [items, locale]
  );
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    boundAction,
    undefined
  );

  const displayPrice = (amount: number, fromCurrency: typeof cfg.currency) =>
    formatPrice(convertForDisplay(amount, fromCurrency, cfg.currency));

  const subtotal = items.reduce(
    (s, i) => s + convertForDisplay(i.price, i.currency, cfg.currency) * i.quantity,
    0
  );
  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-8 px-8 py-16 animate-[fadeUp_0.5s_ease_both]">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-ink-border" />
        <p className="font-display text-[2rem] italic font-normal text-cream m-0 text-center">
          {t("emptyCart")}
        </p>
        <Link
          href={`/${locale}/cart`}
          className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold no-underline border-b border-gold/30 pb-0.5 transition-[border-color] duration-200 hover:border-gold"
        >
          ← {t("backToCart")}
        </Link>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-ink-border" />
      </div>
    );
  }

  return (
    <div className="max-w-[1080px] mx-auto px-8 pt-12 pb-24 animate-[fadeUp_0.5s_ease_both]">
      {/* Header */}
      <div className="mb-12 border-b border-ink-raised pb-6">
        <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-gold m-0 mb-2">
          — {t("heading")}
        </p>
        <div className="flex items-baseline justify-between">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-normal italic text-cream m-0">
            {t("title")}
          </h1>
          <span className="font-mono text-[0.7rem] tracking-[0.1em] text-cream-muted">
            {String(count()).padStart(2, "0")} {t("pieces")}
          </span>
        </div>
      </div>

      {/* Error banner */}
      {state?.error && (
        <p className="font-mono text-[0.7rem] tracking-[0.05em] text-red-400 mb-8 border border-red-400/20 bg-red-400/5 px-4 py-3">
          {t(state.error as Parameters<typeof t>[0])}
        </p>
      )}

      <form action={formAction}>
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1fr_380px] items-start">
          {/* Shipping details */}
          <div>
            <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-gold m-0 mb-8">
              — {t("shipping")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label={t("fullName")} name="full_name" autoComplete="name" required />
              <Field label={t("email")} name="email" type="email" autoComplete="email" defaultValue={userEmail} required />
              <Field label={t("address")} name="address" autoComplete="street-address" required colSpan />
              <Field label={t("city")} name="city" autoComplete="address-level2" required />
              <Field label={t("country")} name="country" autoComplete="country-name" required />
              <Field label={t("postalCode")} name="postal_code" autoComplete="postal-code" />
              <Field label={t("phone")} name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-ink-surface border border-ink-raised p-6">
              <p className="font-mono text-[0.62rem] tracking-[0.25em] uppercase text-gold m-0 mb-6">
                — {t("orderSummary")}
              </p>

              <div className="flex flex-col gap-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className="relative w-14 aspect-[3/4] shrink-0 overflow-hidden bg-ink-raised">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-ink-raised" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-[1rem] font-medium text-cream m-0 leading-[1.2] truncate">
                        {item.name}
                      </p>
                      <p className="font-mono text-[0.6rem] tracking-[0.1em] text-cream-muted m-0 mt-1">
                        × {item.quantity}
                      </p>
                    </div>
                    <p className="font-mono text-[0.78rem] tracking-[0.05em] text-cream m-0 whitespace-nowrap">
                      {displayPrice(item.price * item.quantity, item.currency)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="h-px mb-5 bg-gradient-to-r from-transparent via-gold to-transparent" />

              <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted">
                    {t("subtotal")}
                  </span>
                  <span className="font-mono text-[0.82rem] tracking-[0.05em] text-cream">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-cream-muted">
                    {t("shippingCost")}
                  </span>
                  <span
                    className={`font-mono text-[0.72rem] tracking-[0.05em] ${
                      qualifiesForFreeShipping ? "text-gold" : "text-cream-muted"
                    }`}
                  >
                    {qualifiesForFreeShipping ? t("shippingFree") : "—"}
                  </span>
                </div>
                <div className="h-px bg-ink-raised my-1" />
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-cream">
                    {t("total")}
                  </span>
                  <span className="font-mono text-[1rem] tracking-[0.05em] text-cream">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full h-[52px] font-mono text-[0.72rem] tracking-[0.25em] uppercase bg-cream text-ink border-none cursor-pointer transition-colors duration-300 hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {pending ? "···" : `${t("placeOrder")} →`}
              </button>
            </div>

            <Link
              href={`/${locale}/cart`}
              className="block text-center mt-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-ink-border no-underline transition-colors duration-200 hover:text-cream-muted"
            >
              ← {t("backToCart")}
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
