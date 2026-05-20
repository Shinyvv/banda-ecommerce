import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HOME } from "@/lib/constants/routes";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold uppercase">Pagina no encontrada</h1>
      <p className="text-sm text-muted-foreground">
        El contenido que buscas no esta disponible en esta demo.
      </p>
      <Button asChild>
        <Link href={HOME}>Volver al inicio</Link>
      </Button>
    </div>
  );
}
