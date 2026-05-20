import type { ProductVariant } from "@/lib/types/product";
import { formatPriceCLP } from "@/lib/formatters";

interface ProductVariantListProps {
  variants: ProductVariant[];
}

export function ProductVariantList({ variants }: ProductVariantListProps) {
  if (!variants.length) {
    return <p className="text-sm text-muted-foreground">Consultar por variantes.</p>;
  }

  return (
    <ul className="space-y-2 text-sm">
      {variants.map((variant) => (
        <li key={variant.id} className="flex items-center justify-between">
          <span className="text-foreground">{variant.name}</span>
          <span className="font-semibold">{formatPriceCLP(variant.price)}</span>
        </li>
      ))}
    </ul>
  );
}
