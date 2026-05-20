export function NostalgiaSection() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
              Fotografia analogica
            </p>
            <h2 className="text-3xl font-semibold uppercase tracking-wide">
              Nostalgia que se imprime
            </h2>
            <p className="text-sm text-white/70">
              Desde rollos Kodak hasta revelado profesional, mantenemos vivo el encanto analogico con calidad moderna.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <ul className="space-y-3 text-sm text-white/80">
              <li>Revelado de rollos y negativos</li>
              <li>Digitalizacion con alta resolucion</li>
              <li>Impresion en papel premium</li>
              <li>Enmarcado y regalos personalizados</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
