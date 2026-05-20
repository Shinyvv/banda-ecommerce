import type { EntityTimestamps } from "@/lib/types/common";

export type Service = EntityTimestamps & {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  priceFrom?: number;
  estimatedTime?: string;
  visible: boolean;
  featured: boolean;
};
