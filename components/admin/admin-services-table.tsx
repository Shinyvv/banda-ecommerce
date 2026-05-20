import type { Service } from "@/lib/types/service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPriceCLP } from "@/lib/formatters";

interface AdminServicesTableProps {
  services: Service[];
}

export function AdminServicesTable({ services }: AdminServicesTableProps) {
  return (
    <div className="rounded-xl border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Precio desde</TableHead>
            <TableHead>Tiempo</TableHead>
            <TableHead>Visible</TableHead>
            <TableHead>Destacado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {services.map((service) => (
            <TableRow key={service.id}>
              <TableCell className="font-semibold">{service.name}</TableCell>
              <TableCell>{service.categoryId}</TableCell>
              <TableCell>
                {service.priceFrom ? formatPriceCLP(service.priceFrom) : "Consultar"}
              </TableCell>
              <TableCell>{service.estimatedTime ?? "-"}</TableCell>
              <TableCell>{service.visible ? "Si" : "No"}</TableCell>
              <TableCell>{service.featured ? "Si" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
