import type { Category } from "@/lib/types/category";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchCategories(): Promise<Category[]> {
  if (!API_URL) {
    return [];
  }

  const response = await fetch(`${API_URL}/categories`, {
    next: { revalidate: 120 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Category[]>;
}
