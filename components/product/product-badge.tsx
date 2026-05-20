import { Badge } from "@/components/ui/badge";

interface ProductBadgeProps {
  available: boolean;
  featured: boolean;
}

export function ProductBadge({ available, featured }: ProductBadgeProps) {
  if (!available) {
    return <Badge variant="outline">No disponible</Badge>;
  }

  if (featured) {
    return <Badge>Destacado</Badge>;
  }

  return <Badge variant="secondary">Disponible</Badge>;
}
