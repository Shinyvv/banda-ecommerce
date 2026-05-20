import type { EntityTimestamps } from "@/lib/types/common";

export type CategoryType = "PRODUCT" | "SERVICE";

export type Category = EntityTimestamps & {
  id: string;
  name: string;
  slug: string;
  type: CategoryType;
  visible: boolean;
};
