import Link from "next/link";
import type { Service } from "@/lib/types/service";
import { ServiceGrid } from "@/components/service/service-grid";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants/routes";

interface FeaturedServicesSectionProps {
  services: Service[];
}

export function FeaturedServicesSection({ services }: FeaturedServicesSectionProps) {
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-14 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold uppercase tracking-wide">
            Servicios destacados
          </h2>
          <p className="text-sm text-muted-foreground">
            Atencion rapida para fotos carnet, visa, revelado y retoque.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href={SERVICES}>Ver todos</Link>
        </Button>
      </div>
      <ServiceGrid services={services} />
    </section>
  );
}
