import Link from "next/link";
import { CATALOG, HOME, LOCATION, SERVICES } from "@/lib/constants/routes";

const NAV_ITEMS = [
  { label: "Inicio", href: HOME },
  { label: "Catalogo", href: CATALOG },
  { label: "Servicios", href: SERVICES },
  { label: "Ubicacion", href: LOCATION },
];

export function MainNav() {
  return (
    <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="text-foreground/80 transition-colors hover:text-foreground"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
