"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function QuickContactSection() {
  return (
    <section className="w-full pb-12">
      <div className="rounded-3xl border border-border bg-muted/40 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold uppercase tracking-wide">
              Consulta rapida
            </h2>
            <p className="text-sm text-muted-foreground">
              Completa los datos y abre WhatsApp para enviar tu consulta.
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Abrir formulario</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Consulta por WhatsApp</DialogTitle>
                <DialogDescription>
                  Esta demo no guarda datos. Usa WhatsApp para enviar el mensaje.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Nombre" />
                <Input placeholder="Telefono" />
                <Textarea placeholder="Que necesitas?" />
              </div>
              <DialogFooter className="gap-2">
                <WhatsappButton href={getWhatsappGeneralUrl()} label="Abrir WhatsApp" />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
