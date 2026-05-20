import { mockServices } from "@/lib/mock/services.mock";
import type { Service } from "@/lib/types/service";

export async function getServices(): Promise<Service[]> {
  return mockServices.filter((service) => service.visible);
}

export async function getFeaturedServices(): Promise<Service[]> {
  return mockServices.filter((service) => service.visible && service.featured);
}

export async function getServicesByCategory(
  categoryId: string
): Promise<Service[]> {
  return mockServices.filter(
    (service) => service.categoryId === categoryId && service.visible
  );
}
