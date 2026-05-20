import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ADMIN,
  ADMIN_CATEGORIES,
  ADMIN_PRODUCTS,
  ADMIN_SERVICES,
} from "@/lib/constants/routes";

const NAV_ITEMS = [
  { label: "Dashboard", href: ADMIN },
  { label: "Productos", href: ADMIN_PRODUCTS },
  { label: "Servicios", href: ADMIN_SERVICES },
  { label: "Categorias", href: ADMIN_CATEGORIES },
];

export function AdminSidebar() {
  return (
    <aside className="hidden h-full w-64 flex-col gap-6 border-r border-border bg-muted/40 p-6 md:flex">
      <div className="space-y-2">
        <p className="text-lg font-semibold uppercase">Admin</p>
        <Badge variant="secondary">Demo</Badge>
      </div>
      <nav className="flex flex-col gap-2 text-sm">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="rounded-md px-3 py-2 font-semibold text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <p className="mt-auto text-xs text-muted-foreground">
        Autenticacion real en fase futura.
      </p>
    </aside>
  );
}
