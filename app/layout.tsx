import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Boaideia — Moda Italiana en Chile',
  description: 'Ropa de mujer italiana de calidad, importada directamente desde España. Pronto moda contemporánea con envíos a todo Chile.',
  keywords: ['moda italiana', 'ropa de mujer', 'pronto moda', 'moda España', 'ropa Chile', 'boaideia'],
  openGraph: {
    title: 'Boaideia — Moda Italiana en Chile',
    description: 'Ropa de mujer italiana de calidad, importada directamente desde España.',
    url: 'https://www.boaideia.cl',
    siteName: 'Boaideia',
    locale: 'es_CL',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
