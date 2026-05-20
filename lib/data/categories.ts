import { mockCategories } from "@/lib/mock/categories.mock";
import type { Category } from "@/lib/types/category";

export async function getCategories(): Promise<Category[]> {
  return mockCategories.filter((category) => category.visible);
}

export async function getProductCategories(): Promise<Category[]> {
  return mockCategories.filter(
    (category) => category.type === "PRODUCT" && category.visible
  );
}

export async function getServiceCategories(): Promise<Category[]> {
  return mockCategories.filter(
    (category) => category.type === "SERVICE" && category.visible
  );
}
