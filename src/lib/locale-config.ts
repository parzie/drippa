import type { PaymentCurrency, Product } from "@/types/database";

type LocaleConfig = {
  currency: PaymentCurrency;
  nameField: keyof Pick<Product, "name_en" | "name_es">;
  descriptionField: keyof Pick<Product, "description_en" | "description_es">;
  priceField: keyof Pick<Product, "price_usd" | "price_cop">;
  formatPrice: (amount: number) => string;
  freeShippingThreshold: number;
};

const configs: Record<string, LocaleConfig> = {
  en: {
    currency: "usd",
    nameField: "name_en",
    descriptionField: "description_en",
    priceField: "price_usd",
    formatPrice: (n) =>
      new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n),
    freeShippingThreshold: 50,
  },
  es: {
    currency: "cop",
    nameField: "name_es",
    descriptionField: "description_es",
    priceField: "price_cop",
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
