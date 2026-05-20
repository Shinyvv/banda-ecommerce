import type { Service } from "@/lib/types/service";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchServices(): Promise<Service[]> {
  if (!API_URL) {
    return [];
  }

  const response = await fetch(`${API_URL}/services`, {
    next: { revalidate: 120 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch services");
  }

  return response.json() as Promise<Service[]>;
}
