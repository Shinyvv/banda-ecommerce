import { CatalogFilters } from "@/components/product/catalog-filters";
import { ProductGrid } from "@/components/product/product-grid";
import { getProducts } from "@/lib/data/products";
import { getProductCategories } from "@/lib/data/categories";

export default async function CatalogPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getProductCategories(),
  ]);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12 md:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold uppercase tracking-wide">Catalogo</h1>
        <p className="text-sm text-muted-foreground">
          Productos fotograficos con precios claros y variantes disponibles.
        </p>
      </div>
      <CatalogFilters categories={categories} />
      <ProductGrid products={products} />
    </main>
  );
}
