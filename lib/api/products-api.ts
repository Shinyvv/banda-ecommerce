import type { Product } from "@/lib/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchProducts(): Promise<Product[]> {
  if (!API_URL) {
    return [];
  }

  const response = await fetch(`${API_URL}/products`, {
    next: { revalidate: 120 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json() as Promise<Product[]>;
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  if (!API_URL) {
    return null;
  }

  const response = await fetch(`${API_URL}/products/${slug}`, {
    next: { revalidate: 120 },
  });

  if (!response.ok) {
    return null;
  }

  return response.json() as Promise<Product>;
}
