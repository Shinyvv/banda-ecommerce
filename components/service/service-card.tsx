import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Service } from "@/lib/types/service";
import { Badge } from "@/components/ui/badge";
import { formatPriceCLP } from "@/lib/formatters";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { getWhatsappServiceUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardContent className="space-y-3 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">
            {service.name}
          </h3>
          {service.featured ? <Badge>Destacado</Badge> : null}
        </div>
        <p className="text-sm text-muted-foreground">{service.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {service.priceFrom ? (
            <span className="font-semibold text-foreground">
              Desde {formatPriceCLP(service.priceFrom)}
            </span>
          ) : (
            <span className="font-semibold text-foreground">
              Consultar precio
            </span>
          )}
          {service.estimatedTime ? (
            <span className="text-muted-foreground">
              Tiempo: {service.estimatedTime}
            </span>
          ) : null}
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <WhatsappButton
          href={getWhatsappServiceUrl(service.name)}
          label="Consultar"
          className="w-full"
        />
      </CardFooter>
    </Card>
  );
}
