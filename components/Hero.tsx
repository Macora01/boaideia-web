export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-espresso pt-16">
      {/* Textura de fondo */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #B5654A 0%, transparent 50%), radial-gradient(circle at 80% 20%, #EDE0CE 0%, transparent 40%)' }}
      />

      {/* Línea decorativa izquierda */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-24 bg-terracotta/40" />
        <span className="text-terracotta/60 text-xs tracking-[0.3em] [writing-mode:vertical-rl] rotate-180 font-light">
          NUEVA COLECCIÓN
        </span>
        <div className="w-px h-24 bg-terracotta/40" />
      </div>

      {/* Contenido central */}
      <div className="relative text-center px-6 max-w-4xl mx-auto animate-fade-up">
        <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-6 font-light">
          Moda italiana · Importada desde España
        </p>

        <h1 className="font-serif text-cream leading-none mb-8">
          <span className="block text-6xl sm:text-8xl lg:text-[9rem] font-light tracking-tight">
            Boaideia
          </span>
          <span className="block text-lg sm:text-xl text-sand/70 font-light tracking-[0.3em] mt-4">
            BUENA IDEA. BUENA ROPA.
          </span>
        </h1>

        <p className="text-sand/70 text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto mb-10">
          Prendas de mujer con diseño contemporáneo italiano,
          seleccionadas directamente en España para ti.
          Ediciones limitadas que no encontrarás en otro lugar.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://www.instagram.com/boaideia.tienda/"
            target="_blank" rel="noopener noreferrer"
            className="bg-terracotta text-cream px-8 py-3.5 tracking-widest text-sm hover:bg-cream hover:text-espresso transition-all duration-300"
          >
            VER COLECCIÓN
          </a>
          <a
            href="#nosotras"
            className="border border-sand/30 text-sand/80 px-8 py-3.5 tracking-widest text-sm hover:border-terracotta hover:text-terracotta transition-all duration-300"
          >
            NUESTRA HISTORIA
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sand/40">
        <span className="text-xs tracking-widest">DESCUBRIR</span>
        <div className="w-px h-10 bg-sand/20 animate-pulse" />
      </div>
    </section>
  );
}
