"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CATALOG, HOME, LOCATION, SERVICES } from "@/lib/constants/routes";

const NAV_ITEMS = [
  { label: "Inicio", href: HOME },
  { label: "Catalogo", href: CATALOG },
  { label: "Servicios", href: SERVICES },
  { label: "Ubicacion", href: LOCATION },
];

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <SheetHeader>
          <SheetTitle>Banda Fotografica</SheetTitle>
        </SheetHeader>
        <div className="mt-6 flex flex-col gap-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-base font-semibold text-foreground/80 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
