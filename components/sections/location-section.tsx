import { BUSINESS_ADDRESS, BUSINESS_CITY } from "@/lib/constants/business";

export function LocationSection() {
  return (
    <section id="ubicacion" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold uppercase tracking-wide">Ubicacion</h2>
          <p className="text-sm text-muted-foreground">
            Encuentranos en el centro de {BUSINESS_CITY}. Atencion cercana y rapida.
          </p>
          <div className="rounded-2xl border border-border bg-muted/60 p-4 text-sm">
            <p className="font-semibold text-foreground">{BUSINESS_ADDRESS}</p>
            <p className="text-muted-foreground">{BUSINESS_CITY}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d415.0953027302355!2d-70.92783970545315!3d-33.663317297815446!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662e234d0f47b95%3A0x61c86ab7213d4663!2sBanda%20Fotografica!5e0!3m2!1ses-419!2scl!4v1779248725052!5m2!1ses-419!2scl"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Banda Fotografica"
              className="h-[320px] w-full md:h-[360px]"
            />
          </div>
          <div className="rounded-2xl border border-border bg-[linear-gradient(135deg,_#F5F1E8_0%,_#FFFFFF_55%,_#FFD400_100%)] p-6">
            <div className="rounded-xl border border-border bg-white p-5 text-sm">
              <p className="font-semibold text-foreground">Referencias locales</p>
              <p className="mt-2 text-muted-foreground">
                Estamos junto a Kodak Talagante. Facil acceso desde la avenida principal.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-black px-3 py-1 text-white">
                  Centro Talagante
                </span>
                <span className="rounded-full bg-black px-3 py-1 text-white">
                  Kodak Talagante
                </span>
                <span className="rounded-full bg-black px-3 py-1 text-white">
                  Estacionamiento cercano
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
