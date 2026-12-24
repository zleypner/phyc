import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TechnologyPage from '@/components/pages/TechnologyPage';
import {
  BreadcrumbSchema,
  MedicalDeviceSchema,
  TechnologyFAQSchema,
  TechnologyComparisonSchema,
  SpeakableSchema,
} from '@/components/seo';

const breadcrumbItems = [
  { name: 'Inicio', url: 'https://physicalcarefisioterapia.com' },
  { name: 'Tecnología de Rehabilitación', url: 'https://physicalcarefisioterapia.com/tecnologia-de-rehabilitacion' },
];

export const metadata: Metadata = {
  title: 'Magnetolith EMTT & Ondas de Choque STORZ MEDICAL | Único en Costa Rica | Physical Care',
  description:
    'Physical Care es el ÚNICO centro en Costa Rica con Magnetolith EMTT de STORZ MEDICAL. Tecnología de fisioterapia más avanzada del país: ondas de choque focales/radiales, tecarterapia, tracción vertebral. Resultados comprobados en menos sesiones. +15 años experiencia.',
  keywords: [
    // EXCLUSIVIDAD Y DIFERENCIACIÓN
    'unico magnetolith costa rica',
    'unico EMTT costa rica',
    'unico magnetolith centroamerica',
    'magnetolith EMTT costa rica',
    'STORZ MEDICAL costa rica',
    'tecnologia fisioterapia mas avanzada costa rica',
    'mejor tecnologia fisioterapia costa rica',
    'centro fisioterapia mas moderno costa rica',
    // MAGNETOLITH / EMTT
    'magnetolith',
    'EMTT fisioterapia',
    'magnetotransduccion',
    'extracorporeal magnetotransduction therapy',
    'terapia magnetica avanzada',
    'regeneracion tisular profunda',
    // ONDAS DE CHOQUE
    'ondas de choque focales costa rica',
    'ondas de choque radiales costa rica',
    'ondas de choque STORZ MEDICAL',
    'shockwave therapy costa rica',
    'focused shockwave therapy',
    'radial shockwave therapy',
    // OTRAS TECNOLOGÍAS
    'tecarterapia costa rica',
    'tecar therapy',
    'traccion vertebral computarizada',
    'descompresion espinal costa rica',
    // CONDICIONES TRATADAS
    'tratamiento fascitis plantar tecnologia',
    'tratamiento hernia discal sin cirugia',
    'tratamiento tendinitis cronica',
    'tratamiento dolor lumbar cronico',
    // GENERAL
    'fisioterapia avanzada costa rica',
    'rehabilitacion deportiva tecnologia',
    'fisioterapia regenerativa costa rica',
    'equipos fisioterapia ultima generacion',
  ],
  alternates: {
    canonical: 'https://physicalcarefisioterapia.com/tecnologia-de-rehabilitacion',
  },
  openGraph: {
    title: 'Magnetolith EMTT & Ondas de Choque STORZ MEDICAL | Único en Costa Rica',
    description:
      'Physical Care: único centro en Costa Rica con Magnetolith EMTT de STORZ MEDICAL. La tecnología de fisioterapia más avanzada del país para regeneración tisular profunda, dolor crónico y lesiones deportivas.',
    url: 'https://physicalcarefisioterapia.com/tecnologia-de-rehabilitacion',
    type: 'website',
    locale: 'es_CR',
    images: [
      {
        url: 'https://physicalcarefisioterapia.com/images/technology/magnetolin.webp',
        width: 1200,
        height: 630,
        alt: 'Magnetolith EMTT STORZ MEDICAL - Único en Costa Rica - Physical Care Fisioterapia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Magnetolith EMTT - Único en Costa Rica | Physical Care',
    description: 'La tecnología de fisioterapia más avanzada de Costa Rica. Únicos con Magnetolith EMTT de STORZ MEDICAL.',
    images: ['https://physicalcarefisioterapia.com/images/technology/magnetolin.webp'],
  },
};

export default function Page() {
  return (
    <>
      {/* SEO Schemas para posicionamiento tecnológico */}
      <BreadcrumbSchema items={breadcrumbItems} />
      <MedicalDeviceSchema />
      <TechnologyFAQSchema />
      <TechnologyComparisonSchema />
      <SpeakableSchema
        url="https://physicalcarefisioterapia.com/tecnologia-de-rehabilitacion"
        name="Tecnología de Fisioterapia Avanzada - Magnetolith EMTT y Ondas de Choque STORZ MEDICAL"
        description="Physical Care es el único centro en Costa Rica con Magnetolith EMTT de STORZ MEDICAL. Tecnología de fisioterapia más avanzada del país para regeneración tisular profunda, ondas de choque focales y radiales."
        cssSelector={[
          'h1',
          'h2',
          '.technology-description',
          '.magnetolith-info',
          '.shockwave-info',
        ]}
        contentType="MedicalWebPage"
      />
      <Header />
      <TechnologyPage />
      <Footer />
    </>
  );
}
