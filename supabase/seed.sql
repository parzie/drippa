-- Drippa — Seed data (dummy products for development)
-- Run this AFTER schema.sql in the Supabase SQL Editor

insert into products (slug, name_en, name_es, description_en, description_es, price_usd, price_cop, images, stock) values
  (
    'oversized-linen-shirt',
    'Oversized Linen Shirt', 'Camisa Lino Oversize',
    'Relaxed-fit linen shirt in natural beige. Dropped shoulders, raw-edge hem.',
    'Camisa de lino en beige natural. Hombros caídos, dobladillo sin rematar.',
    89.00, 380000, '{}', 12
  ),
  (
    'cargo-trousers-sand',
    'Cargo Trousers Sand', 'Pantalón Cargo Arena',
    'Wide-leg cargo in sand cotton twill. Six pockets, adjustable hem.',
    'Cargo pierna ancha en sarga de algodón arena. Seis bolsillos, bajo ajustable.',
    120.00, 510000, '{}', 7
  ),
  (
    'knit-polo-slate',
    'Knit Polo Slate', 'Polo Tejido Pizarra',
    'Fine-gauge cotton knit polo in slate grey. Ribbed collar and cuffs.',
    'Polo de punto de algodón fino en gris pizarra. Cuello y puños en canalé.',
    75.00, 320000, '{}', 3
  ),
  (
    'wide-brim-bucket-hat',
    'Wide Brim Bucket Hat', 'Sombrero Pescador Ala Ancha',
    'Washed cotton bucket hat with extended brim. One size.',
    'Sombrero pescador de algodón lavado con ala extendida. Talla única.',
    45.00, 192000, '{}', 0
  ),
  (
    'relaxed-denim-jacket',
    'Relaxed Denim Jacket', 'Chaqueta Denim Relajada',
    'Vintage-wash denim jacket in a boxy silhouette. Faded indigo.',
    'Chaqueta denim lavado vintage en silueta caja. Índigo desgastado.',
    155.00, 660000, '{}', 5
  ),
  (
    'cotton-drawstring-shorts',
    'Cotton Drawstring Shorts', 'Shorts de Algodón con Cordón',
    'Mid-length shorts in heavyweight cotton. Elastic waist with drawstring.',
    'Shorts a media pierna en algodón grueso. Cintura elástica con cordón.',
    65.00, 276000, '{}', 9
  );
