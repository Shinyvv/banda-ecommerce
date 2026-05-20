import type { ProductVariant } from "@/lib/types/product";
import { getProductPriceLabel } from "@/lib/utils";

interface ProductPriceProps {
  variants: ProductVariant[];
}

export function ProductPrice({ variants }: ProductPriceProps) {
  return (
    <span className="text-lg font-semibold text-foreground">
      {getProductPriceLabel(variants)}
    </span>
  );
}
