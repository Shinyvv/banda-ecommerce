import type { Product } from "@/lib/types/product";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getProductPriceLabel } from "@/lib/utils";

interface AdminProductsTableProps {
  products: Product[];
}

export function AdminProductsTable({ products }: AdminProductsTableProps) {
  return (
    <div className="rounded-xl border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Variantes</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Disponible</TableHead>
            <TableHead>Visible</TableHead>
            <TableHead>Destacado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-semibold">{product.name}</TableCell>
              <TableCell>{product.categoryId}</TableCell>
              <TableCell>{product.variants.length}</TableCell>
              <TableCell>{getProductPriceLabel(product.variants)}</TableCell>
              <TableCell>{product.available ? "Si" : "No"}</TableCell>
              <TableCell>{product.visible ? "Si" : "No"}</TableCell>
              <TableCell>{product.featured ? "Si" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
