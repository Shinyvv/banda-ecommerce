import { AdminHeader } from "@/components/admin/admin-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getCategories } from "@/lib/data/categories";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <main className="flex flex-1 flex-col">
      <AdminHeader title="Categorias" subtitle="Tabla demo con categorias mock." />
      <div className="px-6 py-8">
        <div className="rounded-xl border border-border bg-background">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Visible</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-semibold">{category.name}</TableCell>
                  <TableCell>{category.type}</TableCell>
                  <TableCell>{category.slug}</TableCell>
                  <TableCell>{category.visible ? "Si" : "No"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </main>
  );
}
