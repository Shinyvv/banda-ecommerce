"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { CATALOG, SERVICES } from "@/lib/constants/routes";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function HeroSection() {
  return (
    <section className="bg-[linear-gradient(120deg,_#FFD400_0%,_#FFF1A6_55%,_#FFFFFF_100%)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_0.8fr] md:px-6 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="inline-flex items-center rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Kodak vibes en Talagante
          </p>
          <h1 className="text-4xl font-semibold uppercase tracking-wide text-foreground md:text-5xl">
            Todo para tus fotos en Talagante
          </h1>
          <p className="text-base text-foreground/80 md:text-lg">
            Fotografia, revelado, impresion y productos fotograficos con atencion cercana y profesional.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-primary">
              <Link href={SERVICES}>Ver servicios</Link>
            </Button>
            <WhatsappButton
              href={getWhatsappGeneralUrl()}
              label="Consultar por WhatsApp"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            />
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-foreground/70">
            <span>Fotos carnet y visa</span>
            <span>Revelado digital</span>
            <span>Productos analogicos</span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(160deg,_#E30613_0%,_#FFD400_100%)]" />
          <div className="relative rounded-3xl border border-border bg-white p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/70">
              Catalogo destacado
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase">
              Rollos, marcos y revelado
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Todo lo que necesitas para imprimir, enmarcar y conservar tus recuerdos.
            </p>
            <Button asChild variant="outline" className="mt-6 w-full">
              <Link href={CATALOG}>Ver catalogo</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
