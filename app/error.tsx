"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HOME } from "@/lib/constants/routes";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold uppercase">Ocurrio un error</h1>
      <p className="text-sm text-muted-foreground">
        Intenta recargar o vuelve al inicio. Si el problema persiste, escribe por WhatsApp.
      </p>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button onClick={reset}>Reintentar</Button>
        <Button asChild variant="outline">
          <Link href={HOME}>Ir al inicio</Link>
        </Button>
      </div>
    </div>
  );
}
