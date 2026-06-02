"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getLocaleConfig, convertForDisplay } from "@/lib/locale-config";
import type { CartItem } from "@/store/cart";

type ActionState = { error?: string } | undefined;

export async function placeOrder(
  items: CartItem[],
  locale: string,
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (items.length === 0) return { error: "emptyCart" };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const cfg = getLocaleConfig(locale);

  const shipping_address = {
    full_name: formData.get("full_name") as string,
    address: formData.get("address") as string,
    city: formData.get("city") as string,
    country: formData.get("country") as string,
    postal_code: formData.get("postal_code") as string,
    phone: formData.get("phone") as string,
  };

  const customer_email = (formData.get("email") as string) || user?.email || "";
  const customer_name = shipping_address.full_name;

  const total_amount = items.reduce(
    (s, i) => s + convertForDisplay(i.price, i.currency, cfg.currency) * i.quantity,
    0
  );

  // Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      customer_email,
      customer_name,
      shipping_address,
      status: "pending",
      currency: cfg.currency,
      provider: cfg.currency === "cop" ? "wompi" : "stripe",
      total_amount: Math.round(total_amount * 100) / 100,
      locale,
    })
    .select("id")
    .single();

  if (orderError || !order) return { error: "errorGeneric" };

  // Create order items
  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.id,
    quantity: item.quantity,
    unit_price: convertForDisplay(item.price, item.currency, cfg.currency),
    currency: cfg.currency,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
  if (itemsError) return { error: "errorGeneric" };

  redirect(`/${locale}/checkout/success?order=${order.id}`);
}
