import type { PaymentCurrency } from "@/types/database";

type LocaleConfig = {
  currency: PaymentCurrency;
  formatPrice: (amount: number) => string;
  freeShippingThreshold: number;
};

const configs: Record<string, LocaleConfig> = {
  en: {
    currency: "usd",
    formatPrice: (n) =>
      new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n),
    freeShippingThreshold: 50,
  },
  es: {
    currency: "cop",
    formatPrice: (n) =>
      new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(n),
    freeShippingThreshold: 200000,
  },
};

/** Returns locale-specific config. Falls back to "en" for unknown locales. */
export function getLocaleConfig(locale: string): LocaleConfig {
  return configs[locale] ?? configs["en"];
}

// Fixed display-only exchange rates — replace with a live API in production
const DISPLAY_RATES: Partial<Record<`${PaymentCurrency}->${PaymentCurrency}`, number>> = {
  "usd->cop": 4100,
  "cop->usd": 1 / 4100,
};

/**
 * Converts an amount for display purposes only.
 * The stored cart state is never modified.
 */
export function convertForDisplay(
  amount: number,
  from: PaymentCurrency,
  to: PaymentCurrency
): number {
  if (from === to) return amount;
  const rate = DISPLAY_RATES[`${from}->${to}`] ?? 1;
  return amount * rate;
}
