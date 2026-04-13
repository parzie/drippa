-- Drippa — Seed data (dummy products for development)
-- Run this AFTER schema.sql in the Supabase SQL Editor

insert into products (slug, name, description, price, images, stock) values
  (
    'oversized-linen-shirt',
    'Oversized Linen Shirt',
    'Relaxed-fit linen shirt in natural beige. Dropped shoulders, raw-edge hem.',
    89.00, '{}', 12
  ),
  (
    'cargo-trousers-sand',
    'Cargo Trousers Sand',
    'Wide-leg cargo in sand cotton twill. Six pockets, adjustable hem.',
    120.00, '{}', 7
  ),
  (
    'knit-polo-slate',
    'Knit Polo Slate',
    'Fine-gauge cotton knit polo in slate grey. Ribbed collar and cuffs.',
    75.00, '{}', 3
  ),
  (
    'wide-brim-bucket-hat',
    'Wide Brim Bucket Hat',
    'Washed cotton bucket hat with extended brim. One size.',
    45.00, '{}', 0
  ),
  (
    'relaxed-denim-jacket',
    'Relaxed Denim Jacket',
    'Vintage-wash denim jacket in a boxy silhouette. Faded indigo.',
    155.00, '{}', 5
  ),
  (
    'cotton-drawstring-shorts',
    'Cotton Drawstring Shorts',
    'Mid-length shorts in heavyweight cotton. Elastic waist with drawstring.',
    65.00, '{}', 9
  );
