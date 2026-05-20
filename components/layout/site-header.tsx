import Link from "next/link";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";
import { HOME } from "@/lib/constants/routes";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link href={HOME} className="text-lg font-semibold uppercase tracking-wide">
            Banda Fotografica
          </Link>
        </div>
        <MainNav />
        <Button asChild className="hidden md:inline-flex">
          <Link href={getWhatsappGeneralUrl()} target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </Link>
        </Button>
      </div>
    </header>
  );
}
