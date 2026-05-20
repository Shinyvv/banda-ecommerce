import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  BUSINESS_ADDRESS,
  BUSINESS_CITY,
  BUSINESS_INSTAGRAM,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_WHATSAPP_URL,
} from "@/lib/constants/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-lg font-semibold uppercase tracking-wide">
              {BUSINESS_NAME}
            </p>
            <p className="text-sm text-muted-foreground">
              Laboratorio fotografico local con atencion cercana y resultados profesionales.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-foreground">Direccion</p>
            <p className="text-muted-foreground">{BUSINESS_ADDRESS}</p>
            <p className="text-muted-foreground">{BUSINESS_CITY}</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-foreground">Contacto</p>
            <Link
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-muted-foreground hover:text-foreground"
            >
              WhatsApp: {BUSINESS_PHONE}
            </Link>
            <Link
              href={BUSINESS_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-muted-foreground hover:text-foreground"
            >
              Instagram: @bandafotografica
            </Link>
          </div>
        </div>
        <Separator className="my-6" />
        <p className="text-xs text-muted-foreground">
          Catalogo digital demo. Conversion principal por WhatsApp.
        </p>
      </div>
    </footer>
  );
}
