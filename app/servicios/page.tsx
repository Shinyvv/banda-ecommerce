import { ServiceGrid } from "@/components/service/service-grid";
import { QuickContactSection } from "@/components/sections/quick-contact-section";
import { getServices } from "@/lib/data/services";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12 md:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold uppercase tracking-wide">Servicios</h1>
        <p className="text-sm text-muted-foreground">
          Fotografia, revelado y restauracion con atencion profesional en Talagante.
        </p>
      </div>
      <ServiceGrid services={services} />
      <QuickContactSection />
    </main>
  );
}
