import { AdminHeader } from "@/components/admin/admin-header";
import { AdminProductsTable } from "@/components/admin/admin-products-table";
import { getProducts } from "@/lib/data/products";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <main className="flex flex-1 flex-col">
      <AdminHeader title="Productos" subtitle="Tabla demo con productos mock." />
      <div className="px-6 py-8">
        <AdminProductsTable products={products} />
      </div>
    </main>
  );
}
