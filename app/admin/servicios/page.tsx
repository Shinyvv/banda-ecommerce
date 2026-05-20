import { AdminHeader } from "@/components/admin/admin-header";
import { AdminServicesTable } from "@/components/admin/admin-services-table";
import { getServices } from "@/lib/data/services";

export default async function AdminServicesPage() {
  const services = await getServices();

  return (
    <main className="flex flex-1 flex-col">
      <AdminHeader title="Servicios" subtitle="Tabla demo con servicios mock." />
      <div className="px-6 py-8">
        <AdminServicesTable services={services} />
      </div>
    </main>
  );
}
