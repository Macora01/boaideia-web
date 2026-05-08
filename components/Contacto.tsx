export default function Contacto() {
  return (
    <section id="contacto" className="bg-sand/40 py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-terracotta text-xs tracking-[0.5em] uppercase mb-4">Contáctanos</p>
        <h2 className="font-serif text-4xl sm:text-5xl font-light text-espresso mb-4">
          ¿Cómo comprar?
        </h2>
        <p className="text-muted text-sm font-light leading-relaxed mb-12 max-w-lg mx-auto">
          Todo el proceso es simple y cercano. Escríbenos por Instagram o WhatsApp,
          te asesoramos con tallas y disponibilidad, y coordinamos el envío a donde estés en Chile.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {[
            {
              paso: '01',
              titulo: 'Elige tu prenda',
              texto: 'Navega nuestra colección en Instagram y escoge lo que te enamora.',
            },
            {
              paso: '02',
              titulo: 'Escríbenos',
              texto: 'Contáctanos por DM o WhatsApp. Te respondemos rápido con disponibilidad y tallas.',
            },
            {
              paso: '03',
              titulo: 'Recibe en casa',
              texto: 'Coordinamos el envío a todo Chile. Empaque cuidado, entrega confiable.',
            },
          ].map((p) => (
            <div key={p.paso} className="bg-cream p-8 text-left">
              <span className="font-serif text-5xl text-terracotta/30 font-light block mb-3">{p.paso}</span>
              <h3 className="font-serif text-lg text-espresso font-light mb-2">{p.titulo}</h3>
              <p className="text-muted text-sm font-light leading-relaxed">{p.texto}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://www.instagram.com/boaideia.tienda/"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-terracotta text-cream px-8 py-3.5 text-sm tracking-widest hover:bg-espresso transition-all duration-300"
          >
            ESCRIBIR POR INSTAGRAM
          </a>
          {/* WhatsApp — Mario puede agregar su número aquí */}
          <a
            href="https://wa.me/56900000000?text=Hola%20Boaideia%2C%20me%20interesa%20una%20prenda"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-espresso text-espresso px-8 py-3.5 text-sm tracking-widest hover:bg-espresso hover:text-cream transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            ESCRIBIR POR WHATSAPP
          </a>
        </div>
        <p className="text-muted/50 text-xs mt-4 font-light">
          * Actualiza el número de WhatsApp antes de publicar
        </p>
      </div>
    </section>
  );
}
