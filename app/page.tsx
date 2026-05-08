import Navbar    from '@/components/Navbar';
import Hero      from '@/components/Hero';
import Propuesta from '@/components/Propuesta';
import Coleccion from '@/components/Coleccion';
import Historia  from '@/components/Historia';
import Instagram from '@/components/Instagram';
import Contacto  from '@/components/Contacto';
import Footer    from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Propuesta />
      <Coleccion />
      <Historia />
      <Instagram />
      <Contacto />
      <Footer />
    </main>
  );
}
