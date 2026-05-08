export default function Historia() {
  return (
    <section id="nosotras" className="bg-espresso py-24 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Bloque visual */}
        <div className="relative">
          <div className="bg-terracotta/20 border border-terracotta/30 p-12 text-center">
            <span className="font-serif text-8xl text-terracotta/40 leading-none block">B</span>
            <p className="font-serif text-cream text-2xl italic font-light mt-2">
              "Boa Ideia"
            </p>
            <p className="text-sand/50 text-xs tracking-widest mt-2 font-light">PORTUGUÉS · BUENA IDEA</p>
          </div>
          {/* Detalle decorativo */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-terracotta/20 -z-10" />
        </div>

        {/* Texto */}
        <div>
          <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-4">Nuestra historia</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-cream mb-6 leading-tight">
            Una buena idea<br />
            <em className="italic">hecha realidad</em>
          </h2>
          <div className="space-y-4 text-sand/70 font-light leading-relaxed text-sm">
            <p>
              Boaideia nació de una convicción simple: las mujeres chilenas merecen
              acceso a moda italiana de verdad, sin pagar fortunas ni conformarse
              con imitaciones.
            </p>
            <p>
              Viajamos a España, donde la industria del pronto moda italiano tiene
              su mayor distribuidor europeo, y seleccionamos personalmente cada
              prenda que llega a nuestras clientas.
            </p>
            <p>
              No somos una tienda masiva. Somos una curaduría. Cada pieza tiene
              propósito y cada clienta merece sentirse especial con lo que viste.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-terracotta/20">
            <p className="text-sand/50 text-xs tracking-widest font-light">
              SANTIAGO, CHILE · IMPORTACIÓN DIRECTA DESDE ESPAÑA · HECHO EN ITALIA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
