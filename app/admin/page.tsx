import { AdminDemoAlert } from "@/components/admin/admin-demo-alert";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminStatCard } from "@/components/admin/admin-stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { getCategories } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";
import { getServices } from "@/lib/data/services";

export default async function AdminDashboardPage() {
  const [products, services, categories] = await Promise.all([
    getProducts(),
    getServices(),
    getCategories(),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <AdminHeader
        title="Dashboard"
        subtitle="Modo demo. Sin acciones reales."
      />
      <div className="space-y-6 px-6 py-8">
        <Card className="border-primary/30 bg-primary/10">
          <CardContent className="flex flex-col gap-4 pt-6 text-sm text-foreground md:flex-row md:items-center md:justify-between">
            <p>
              Estimacion para demo. En fase futura se agregara autenticacion real y gestion completa.
            </p>
            <AdminDemoAlert />
          </CardContent>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AdminStatCard label="Productos" value={products.length} />
          <AdminStatCard label="Servicios" value={services.length} />
          <AdminStatCard label="Categorias" value={categories.length} />
        </div>
      </div>
    </main>
  );
}
