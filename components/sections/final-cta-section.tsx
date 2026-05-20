"use client";

import { motion } from "motion/react";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function FinalCtaSection() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-white p-8 md:flex-row md:items-center"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Listos para ayudarte
            </p>
            <h2 className="text-3xl font-semibold uppercase tracking-wide">
              Agenda tu consulta por WhatsApp
            </h2>
            <p className="text-sm text-muted-foreground">
              Respuesta rapida, precios claros y orientacion personalizada.
            </p>
          </div>
          <WhatsappButton
            href={getWhatsappGeneralUrl()}
            label="Escribir por WhatsApp"
            className="bg-primary text-primary-foreground"
          />
        </motion.div>
      </div>
    </section>
  );
}
