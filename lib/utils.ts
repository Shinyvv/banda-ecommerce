import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatPriceCLP } from "@/lib/formatters";
import type { ProductVariant } from "@/lib/types/product";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getVariantPriceRange(variants: ProductVariant[]) {
  const prices = variants
    .map((variant) => variant.price)
    .filter((price) => Number.isFinite(price));

  if (!prices.length) {
    return null;
  }

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function getProductPriceLabel(variants: ProductVariant[]): string {
  const range = getVariantPriceRange(variants);

  if (!range) {
    return "Consultar precio";
  }

  if (range.min === range.max) {
    return formatPriceCLP(range.min);
  }

  return `Desde ${formatPriceCLP(range.min)}`;
}
