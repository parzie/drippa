import type { Product } from "@/types/database";

export const mockProducts: Product[] = [
  {
    id: "1",
    slug: "oversized-linen-shirt",
    name: "Oversized Linen Shirt",
    description:
      "Relaxed-fit linen shirt in natural beige. Dropped shoulders, raw-edge hem. Wear it open over a tank or buttoned as a standalone piece.",
    price: 89.0,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=80",
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=900&q=80",
      "https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=900&q=80",
    ],
    stock: 12,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    slug: "cargo-trousers-sand",
    name: "Cargo Trousers Sand",
    description:
      "Wide-leg cargo in sand cotton twill. Six pockets, adjustable hem. Relaxed through the hip and thigh, tapered slightly at the ankle.",
    price: 120.0,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=80",
      "https://images.unsplash.com/photo-1541840031508-326905e0c2cb?w=900&q=80",
    ],
    stock: 7,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    slug: "knit-polo-slate",
    name: "Knit Polo Slate",
    description:
      "Fine-gauge cotton knit polo in slate grey. Ribbed collar and cuffs. A refined everyday essential that pairs with everything.",
    price: 75.0,
    images: [
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=900&q=80",
      "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=900&q=80",
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=900&q=80",
    ],
    stock: 3,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "4",
    slug: "wide-brim-bucket-hat",
    name: "Wide Brim Bucket Hat",
    description:
      "Washed cotton bucket hat with an extended brim for sun protection. Adjustable inner band. One size fits most.",
    price: 45.0,
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&q=80",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=900&q=80",
      "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=900&q=80",
    ],
    stock: 0,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "5",
    slug: "relaxed-denim-jacket",
    name: "Relaxed Denim Jacket",
    description:
      "Vintage-wash denim jacket in a boxy silhouette. Faded indigo with subtle whiskering. A wardrobe anchor for every season.",
    price: 155.0,
    images: [
      "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=900&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=900&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=80",
    ],
    stock: 5,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "6",
    slug: "cotton-drawstring-shorts",
    name: "Cotton Drawstring Shorts",
    description:
      "Mid-length shorts in heavyweight cotton. Elastic waist with a flat drawstring. Two side pockets and one back patch pocket.",
    price: 65.0,
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=80",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=900&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=900&q=80",
    ],
    stock: 9,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];
