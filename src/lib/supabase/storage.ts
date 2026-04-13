import { createClient } from "./client";

const BUCKET = "product-images";

/**
 * Uploads a product image and returns the public URL.
 * Path format: {productId}/{filename}
 */
export async function uploadProductImage(
  productId: string,
  file: File
): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split(".").pop();
  const path = `${productId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "31536000", // 1 year — images are immutable by path
    upsert: false,
  });

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Deletes a product image by its public URL.
 */
export async function deleteProductImage(publicUrl: string): Promise<void> {
  const supabase = createClient();
  const url = new URL(publicUrl);
  // Extract path after /storage/v1/object/public/{bucket}/
  const path = url.pathname.split(`/${BUCKET}/`)[1];
  if (!path) return;

  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) throw error;
}

/**
 * Returns a Supabase Storage URL with image transform params.
 * Use for thumbnails and responsive images to avoid loading full-size files.
 */
export function getImageUrl(
  publicUrl: string,
  options: { width?: number; height?: number; quality?: number } = {}
): string {
  const { width, height, quality = 80 } = options;
  const params = new URLSearchParams();
  if (width) params.set("width", String(width));
  if (height) params.set("height", String(height));
  params.set("quality", String(quality));
  return `${publicUrl}?${params}`;
}
