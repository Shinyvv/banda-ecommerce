import type { EntityTimestamps } from "@/lib/types/common";

export type ProductVariant = {
  id: string;
  productId: string;
  name: string;
  price: number;
  available: boolean;
  sortOrder: number;
};

export type ProductImage = {
  id: string;
  productId: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
};

export type Product = EntityTimestamps & {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  images: ProductImage[];
  variants: ProductVariant[];
  available: boolean;
  visible: boolean;
  featured: boolean;
};
