import type { Product } from "@/types/database";

export const mockProducts: Product[] = [
  {
    id: "1",
    slug: "oversized-linen-shirt",
    name_en: "Oversized Linen Shirt",
    name_es: "Camisa Lino Oversize",
    description_en:
      "Relaxed-fit linen shirt in natural beige. Dropped shoulders, raw-edge hem. Wear it open over a tank or buttoned as a standalone piece.",
    description_es:
      "Camisa de lino en beige natural con corte relajado. Hombros caídos y dobladillo sin rematar. Úsala abierta sobre una camiseta o abotonada como pieza principal.",
    price_usd: 89.0,
    price_cop: 380000,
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
    name_en: "Cargo Trousers Sand",
    name_es: "Pantalón Cargo Arena",
    description_en:
      "Wide-leg cargo in sand cotton twill. Six pockets, adjustable hem. Relaxed through the hip and thigh, tapered slightly at the ankle.",
    description_es:
      "Cargo pierna ancha en sarga de algodón arena. Seis bolsillos y bajo ajustable. Amplios en cadera y muslo, ligeramente estrechos en el tobillo.",
    price_usd: 120.0,
    price_cop: 510000,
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
    name_en: "Knit Polo Slate",
    name_es: "Polo Tejido Pizarra",
    description_en:
      "Fine-gauge cotton knit polo in slate grey. Ribbed collar and cuffs. A refined everyday essential that pairs with everything.",
    description_es:
      "Polo de punto de algodón fino en gris pizarra. Cuello y puños en canalé. Un esencial refinado para el día a día que combina con todo.",
    price_usd: 75.0,
    price_cop: 320000,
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
    name_en: "Wide Brim Bucket Hat",
    name_es: "Sombrero Pescador Ala Ancha",
    description_en:
      "Washed cotton bucket hat with an extended brim for sun protection. Adjustable inner band. One size fits most.",
    description_es:
      "Sombrero pescador de algodón lavado con ala extendida para protección solar. Banda interior ajustable. Talla única.",
    price_usd: 45.0,
    price_cop: 192000,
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
    name_en: "Relaxed Denim Jacket",
    name_es: "Chaqueta Denim Relajada",
    description_en:
      "Vintage-wash denim jacket in a boxy silhouette. Faded indigo with subtle whiskering. A wardrobe anchor for every season.",
    description_es:
      "Chaqueta denim lavado vintage en silueta caja. Índigo desgastado con bigotes sutiles. Un ancla de guardarropa para cada temporada.",
    price_usd: 155.0,
    price_cop: 660000,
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
    name_en: "Cotton Drawstring Shorts",
    name_es: "Shorts de Algodón con Cordón",
    description_en:
      "Mid-length shorts in heavyweight cotton. Elastic waist with a flat drawstring. Two side pockets and one back patch pocket.",
    description_es:
      "Shorts a media pierna en algodón grueso. Cintura elástica con cordón plano. Dos bolsillos laterales y uno trasero de parche.",
    price_usd: 65.0,
    price_cop: 276000,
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
