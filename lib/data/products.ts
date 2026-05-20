import { mockProducts } from "@/lib/mock/products.mock";
import type { Product } from "@/lib/types/product";

export async function getProducts(): Promise<Product[]> {
  return mockProducts.filter((product) => product.visible);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return mockProducts.filter((product) => product.visible && product.featured);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (
    mockProducts.find(
      (product) => product.slug === slug && product.visible
    ) ?? null
  );
}

export async function getProductsByCategory(
  categoryId: string
): Promise<Product[]> {
  return mockProducts.filter(
    (product) => product.categoryId === categoryId && product.visible
  );
}
