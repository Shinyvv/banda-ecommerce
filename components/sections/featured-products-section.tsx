import Link from "next/link";
import type { Product } from "@/lib/types/product";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { CATALOG } from "@/lib/constants/routes";

interface FeaturedProductsSectionProps {
  products: Product[];
}

export function FeaturedProductsSection({ products }: FeaturedProductsSectionProps) {
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-14 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold uppercase tracking-wide">
            Productos destacados
          </h2>
          <p className="text-sm text-muted-foreground">
            Rollos, albumes y accesorios para fotografia analogica y digital.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href={CATALOG}>Ver catalogo</Link>
        </Button>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
