const pilares = [
  {
    icon: '✦',
    titulo: 'Diseño Italiano',
    texto: 'Cada prenda nace en talleres italianos con décadas de tradición en confección de moda femenina contemporánea.',
  },
  {
    icon: '✦',
    titulo: 'Importación Directa',
    texto: 'Sin intermediarios innecesarios. Compramos directamente en España para ofrecerte calidad real a precio justo.',
  },
  {
    icon: '✦',
    titulo: 'Ediciones Limitadas',
    texto: 'No producimos masivamente. Cada colección es cuidadosamente curada para que tu estilo sea único y exclusivo.',
  },
];

export default function Propuesta() {
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Título */}
        <div className="text-center mb-16">
          <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-3">Por qué Boaideia</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-espresso">
            La diferencia que se siente
          </h2>
        </div>

        {/* Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pilares.map((p) => (
            <div key={p.titulo} className="text-center group">
              <span className="text-terracotta text-2xl block mb-4">{p.icon}</span>
              <h3 className="font-serif text-xl font-light text-espresso mb-3 tracking-wide">
                {p.titulo}
              </h3>
              <p className="text-muted text-sm leading-relaxed font-light">{p.texto}</p>
            </div>
          ))}
        </div>

        {/* Separador decorativo */}
        <div className="flex items-center gap-4 mt-20">
          <div className="flex-1 h-px bg-sand" />
          <span className="font-serif text-muted text-lg italic font-light">"Buena idea, buena ropa"</span>
          <div className="flex-1 h-px bg-sand" />
        </div>
      </div>
    </section>
  );
}
