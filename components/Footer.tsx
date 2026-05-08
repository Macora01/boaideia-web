export default function Footer() {
  return (
    <footer className="bg-espresso py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-terracotta/20">
          <span className="font-serif text-2xl font-light tracking-[0.2em] text-cream">
            BOAIDEIA
          </span>
          <div className="flex items-center gap-6 text-sand/50 text-xs tracking-widest font-light">
            <a href="#coleccion" className="hover:text-terracotta transition-colors">COLECCIÓN</a>
            <a href="#nosotras"  className="hover:text-terracotta transition-colors">NOSOTRAS</a>
            <a href="#contacto"  className="hover:text-terracotta transition-colors">CONTACTO</a>
            <a
              href="https://www.instagram.com/boaideia.tienda/"
              target="_blank" rel="noopener noreferrer"
              className="hover:text-terracotta transition-colors"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sand/30 text-xs font-light">
          <p>© {new Date().getFullYear()} Boaideia · Santiago, Chile</p>
          <p>Moda italiana importada desde España</p>
        </div>
      </div>
    </footer>
  );
}
