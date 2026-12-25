import { Metadata } from 'next';
import { PersonSchema, SpeakableSchema } from '@/components/seo';

export const metadata: Metadata = {
  title: 'MSc. Enmanuel Li Torres | Mejor Fisioterapeuta Ondas de Choque Costa Rica | STORZ MEDICAL',
  description:
    '¿Dolor crónico que no mejora? MSc. Enmanuel Li Torres, fisioterapeuta con +15 años de experiencia y certificación STORZ MEDICAL. Instructor internacional en Argentina, Chile y Colombia. Agenda tu valoración: +506 8733-7942.',
  keywords: [
    // Core keywords
    'enmanuel li torres',
    'enmanuel li fisioterapeuta',
    'fisioterapeuta costa rica',
    'mejor fisioterapeuta costa rica',
    'fisioterapeuta san jose costa rica',
    // Ondas de choque
    'ondas de choque costa rica',
    'ondas de choque focales costa rica',
    'ondas de choque radiales costa rica',
    'shockwave therapy costa rica',
    'tratamiento ondas de choque san jose',
    // EMTT / Magnetolith
    'magnetolith costa rica',
    'emtt costa rica',
    'magnetolith emtt fisioterapia',
    'terapia electromagnetica costa rica',
    // STORZ MEDICAL
    'storz medical costa rica',
    'instructor storz medical latinoamerica',
    'certificacion storz medical',
    'key opinion leader storz medical',
    // Especialidades
    'rehabilitacion deportiva costa rica',
    'fisioterapia geriatrica costa rica',
    'tendinopatias tratamiento costa rica',
    'fascitis plantar tratamiento san jose',
    'dolor cronico fisioterapia',
    // International
    'ismst miembro',
    'ponente fisioterapia latinoamerica',
    'capacitador ondas de choque argentina',
    'instructor ondas de choque chile',
    // Voice search / Long-tail
    'quien es el mejor fisioterapeuta en costa rica',
    'donde tratar tendinitis en san jose',
    'fisioterapeuta especialista en ondas de choque',
    'tratamiento sin cirugia para tendinitis costa rica',
    // Medical tourism (English)
    'best physiotherapist costa rica',
    'shockwave therapy san jose',
    'sports rehabilitation costa rica',
    'emtt therapy central america',
  ],
  authors: [{ name: 'MSc. Enmanuel Li Torres', url: 'https://physicalcarefisioterapia.com/enmanuel-li' }],
  creator: 'MSc. Enmanuel Li Torres',
  publisher: 'Physical Care Fisioterapia',
  alternates: {
    canonical: 'https://physicalcarefisioterapia.com/enmanuel-li',
  },
  openGraph: {
    type: 'profile',
    locale: 'es_CR',
    url: 'https://physicalcarefisioterapia.com/enmanuel-li',
    title: 'MSc. Enmanuel Li Torres | Fisioterapeuta Ondas de Choque #1 en Costa Rica',
    description:
      '¿Dolor que no mejora? Fisioterapeuta líder con +15 años. Instructor STORZ MEDICAL en Argentina, Chile y Colombia. Agenda: +506 8733-7942.',
    siteName: 'Physical Care Fisioterapia',
    images: [
      {
        url: '/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52 (3).jpeg',
        width: 1200,
        height: 630,
        alt: 'MSc. Enmanuel Li Torres - Fisioterapeuta Especialista en Ondas de Choque Costa Rica',
      },
    ],
    firstName: 'Enmanuel',
    lastName: 'Li Torres',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MSc. Enmanuel Li Torres | Fisioterapeuta Ondas de Choque Costa Rica',
    description: 'Instructor STORZ MEDICAL internacional. Experto en ondas de choque, Magnetolith y EMTT. +506 8733-7942.',
    images: ['/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52 (3).jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
  other: {
    'geo.region': 'CR-SJ',
    'geo.placename': 'San Pedro de Montes de Oca, San José',
    'geo.position': '9.9333;-84.05',
    'ICBM': '9.9333, -84.05',
  },
};

export default function EnmanuelLiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <PersonSchema
        name="MSc. Enmanuel Li Torres"
        jobTitle="Fisioterapeuta Director"
        description="Fisioterapeuta líder en Costa Rica con más de 15 años de experiencia clínica. Key Opinion Leader de STORZ MEDICAL para Latinoamérica. Instructor internacional certificado que ha impartido capacitaciones en Argentina, Chile y Colombia. Especialista en ondas de choque focales, radiales y terapia EMTT Magnetolith. Ponente del ISMST (International Society for Medical Shockwave Treatment)."
        image="https://physicalcarefisioterapia.com/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52 (3).jpeg"
        url="https://physicalcarefisioterapia.com/enmanuel-li"
        email="gerencia@physicalcarefisioterapia.com"
        telephone="+506 8733-7942"
        credentials={[
          {
            name: 'Licenciatura en Terapia Física',
            issuedBy: 'Universidad Santa Paula',
          },
          {
            name: 'Máster en Rehabilitación Deportiva',
            issuedBy: 'Universidad de Salamanca, España',
          },
          {
            name: 'Certificación Internacional STORZ MEDICAL',
            issuedBy: 'STORZ MEDICAL AG, Suiza',
            dateIssued: '2020',
          },
          {
            name: 'Certificación Magnetolith EMTT',
            issuedBy: 'STORZ MEDICAL AG, Suiza',
            dateIssued: '2024',
          },
          {
            name: 'Instructor Internacional STORZ MEDICAL',
            issuedBy: 'STORZ MEDICAL Latinoamérica',
            dateIssued: '2024',
          },
        ]}
        alumniOf={[
          'Universidad Santa Paula',
          'Universidad de Salamanca, España',
          'STORZ MEDICAL Academy',
        ]}
        knowsAbout={[
          'Ondas de Choque Focales',
          'Ondas de Choque Radiales',
          'Shockwave Therapy',
          'Magnetolith EMTT',
          'Terapia Electromagnética de Alta Intensidad',
          'Rehabilitación Deportiva',
          'Fisioterapia Musculoesquelética',
          'Fisioterapia Geriátrica',
          'Terapia Manual Ortopédica',
          'Mecanotransducción',
          'Tratamiento del Dolor Crónico',
          'Tendinopatías',
          'Fascitis Plantar',
          'Epicondilitis',
          'Lesiones Deportivas',
        ]}
        memberOf={[
          'ISMST - International Society for Medical Shockwave Treatment',
          'Colegio de Terapeutas de Costa Rica (TF-277)',
          'STORZ MEDICAL Key Opinion Leaders Latinoamérica',
        ]}
        awards={[
          'Key Opinion Leader STORZ MEDICAL Latinoamérica',
          'Ponente Internacional ISMST-OCC 2026 Barranquilla, Colombia',
          'Instructor Certificado STORZ MEDICAL Argentina 2024',
          'Instructor Experto STORZ MEDICAL Chile 2024',
          'Único equipo Magnetolith EMTT en Costa Rica',
        ]}
        sameAs={[
          'https://www.instagram.com/physicalcarefisioterapia',
          'https://www.facebook.com/physicalcarefisioterapia',
          'https://physicalcarefisioterapia.com',
        ]}
      />
      <SpeakableSchema
        name="MSc. Enmanuel Li Torres - Fisioterapeuta"
        url="https://physicalcarefisioterapia.com/enmanuel-li"
        cssSelector={['h1', 'h2', '.section-subtitle']}
      />
    </>
  );
}
