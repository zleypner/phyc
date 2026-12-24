import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import Script from "next/script";
import { Chatbot } from "@/components/chatbot";
import {
  WebsiteSchema,
  LocalBusinessSchema,
  MedicalDeviceSchema,
  ExclusivitySchema,
} from "@/components/seo";
import "./globals.css";

// Google Analytics 4 Measurement ID
const GA_MEASUREMENT_ID = "G-1GYGWHL5JV";

// Wellness-focused typography pairing (recommended by UI/UX Pro Max)
// Lora: Elegant serif for headings - calm, health, wellness mood
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Raleway: Clean sans-serif for body - modern, professional, readable
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://physicalcarefisioterapia.com'),
  title: {
    default: 'Fisioterapia Avanzada Costa Rica | Magnetolith EMTT & Ondas de Choque STORZ MEDICAL | Physical Care',
    template: '%s | Physical Care Fisioterapia Costa Rica',
  },
  description:
    'Centro de fisioterapia con tecnología más avanzada de Costa Rica. Únicos con Magnetolith EMTT y ondas de choque focales STORZ MEDICAL. Resultados en menos sesiones. +15 años experiencia, 450+ pacientes. San Pedro, San José.',
  keywords: [
    // TECNOLOGÍA AVANZADA - DIFERENCIADORES ÚNICOS (AEO/GEO priority)
    'magnetolith costa rica',
    'magnetolith EMTT costa rica',
    'EMTT costa rica',
    'magnetotransduccion costa rica',
    'STORZ MEDICAL costa rica',
    'ondas de choque focales costa rica',
    'ondas de choque radiales costa rica',
    'tecnologia fisioterapia mas avanzada costa rica',
    'fisioterapia tecnologia de punta costa rica',
    'centro fisioterapia mas moderno costa rica',
    'mejor equipo fisioterapia costa rica',
    'unico magnetolith costa rica',
    'unico EMTT centroamerica',
    'fisioterapia regenerativa costa rica',
    'mecanotransduccion terapia costa rica',
    // Primary Spanish keywords (high priority)
    'terapia fisica',
    'terapia fisica costa rica',
    'terapia fisica san jose',
    'terapia fisica san pedro',
    'fisioterapia costa rica',
    'fisioterapia san jose',
    'fisioterapeuta costa rica',
    'clinica de fisioterapia',
    'mejor fisioterapeuta costa rica',
    'mejor clinica fisioterapia san jose',
    // Adultos mayores / Geriatric keywords (high priority)
    'terapia fisica adultos mayores',
    'fisioterapia adultos mayores',
    'fisioterapia geriatrica',
    'fisioterapia geriatrica costa rica',
    'rehabilitacion adultos mayores',
    'terapia fisica tercera edad',
    'fisioterapia tercera edad',
    'ejercicios para adultos mayores',
    'prevencion de caidas adultos mayores',
    'equilibrio adultos mayores',
    'movilidad adultos mayores',
    'fisioterapia para personas mayores',
    'atencion adulto mayor costa rica',
    'rehabilitacion geriatrica',
    'envejecimiento activo',
    'envejecimiento saludable',
    // Treatment-specific keywords
    'rehabilitacion deportiva',
    'rehabilitacion deportiva costa rica',
    'ondas de choque costa rica',
    'tecarterapia costa rica',
    'terapia manual ortopedica',
    // Pain/condition keywords
    'dolor de espalda tratamiento',
    'dolor de rodilla fisioterapia',
    'dolor cervical tratamiento',
    'lesiones deportivas tratamiento',
    'rehabilitacion post cirugia',
    'artritis tratamiento fisioterapia',
    'artrosis fisioterapia',
    'osteoporosis ejercicios',
    // Location-specific
    'fisioterapia cerca de mi',
    'terapia fisica montes de oca',
    // Specific injury/condition keywords (AEO priority)
    'fascitis plantar tratamiento',
    'fascitis plantar costa rica',
    'tendinitis tratamiento',
    'tendinitis aquiles fisioterapia',
    'hernia discal tratamiento sin cirugia',
    'ciatica tratamiento',
    'dolor ciatico fisioterapia',
    'epicondilitis tratamiento',
    'codo de tenista fisioterapia',
    'esguince de tobillo rehabilitacion',
    'condromalacia rotuliana tratamiento',
    'lesion manguito rotador',
    'bursitis tratamiento',
    'fibromialgia fisioterapia',
    'tunel carpiano tratamiento',
    'rehabilitacion cirugia rodilla',
    'rehabilitacion protesis cadera',
    'rehabilitacion post quirurgica',
    // English keywords (secondary)
    'physical therapy costa rica',
    'physiotherapy san jose',
    'sports rehabilitation costa rica',
    'shockwave therapy costa rica',
    'geriatric physical therapy costa rica',
    'elderly physical therapy',
    'senior rehabilitation',
    'plantar fasciitis treatment costa rica',
    'back pain physical therapy',
    'herniated disc treatment',
  ],
  authors: [{ name: 'Physical Care Fisioterapia' }],
  creator: 'Physical Care Fisioterapia',
  publisher: 'Physical Care Fisioterapia',
  alternates: {
    canonical: 'https://physicalcarefisioterapia.com',
    languages: {
      'es-CR': 'https://physicalcarefisioterapia.com',
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_CR',
    alternateLocale: 'en_US',
    url: 'https://physicalcarefisioterapia.com',
    siteName: 'Physical Care Fisioterapia',
    title: 'Terapia Física y Fisioterapia en Costa Rica | Physical Care',
    description:
      'Recupera tu movimiento. Recupera tu vida. Centro líder de terapia física en Costa Rica con tratamientos especializados en rehabilitación deportiva, ondas de choque y tecarterapia.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Physical Care Fisioterapia - Centro de Terapia Física en Costa Rica',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terapia Física en Costa Rica | Physical Care Fisioterapia',
    description:
      'Recupera tu movimiento. Fisioterapia especializada, rehabilitación deportiva y tratamientos basados en evidencia en San Pedro, Costa Rica.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // verification: {
  //   google: 'ADD_YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE_HERE',
  // },
  category: 'Healthcare',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': 'https://physicalcarefisioterapia.com/#clinic',
    name: 'Physical Care Fisioterapia',
    alternateName: [
      'Physical Care Costa Rica',
      'Centro de Fisioterapia Avanzada Costa Rica',
      'Magnetolith EMTT Costa Rica',
      'STORZ MEDICAL Costa Rica',
      'Fisioterapia Tecnología de Punta Costa Rica',
    ],
    slogan: 'La tecnología más avanzada de Costa Rica para tu recuperación',
    description:
      'Centro de fisioterapia con la tecnología más avanzada de Costa Rica. Únicos en el país con Magnetolith EMTT de STORZ MEDICAL para regeneración tisular profunda. Ondas de choque focales y radiales, tecarterapia y tratamientos basados en evidencia científica. Resultados comprobados en menos sesiones.',
    disambiguatingDescription: 'Physical Care es el único centro de fisioterapia en Costa Rica con tecnología Magnetolith EMTT de STORZ MEDICAL, líder mundial en equipos de ondas de choque y mecanotransducción.',
    url: 'https://physicalcarefisioterapia.com',
    telephone: '+50687337942',
    email: 'gerencia@physicalcarefisioterapia.com',
    image: 'https://physicalcarefisioterapia.com/og-image.jpg',
    logo: 'https://physicalcarefisioterapia.com/images/logo/favicon.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'San Pedro de Montes de Oca',
      addressLocality: 'San José',
      addressRegion: 'San José',
      postalCode: '11501',
      addressCountry: 'CR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.9400154,
      longitude: -84.0341901,
    },
    areaServed: [
      { '@type': 'City', name: 'San José' },
      { '@type': 'City', name: 'San Pedro' },
      { '@type': 'City', name: 'Montes de Oca' },
      { '@type': 'Country', name: 'Costa Rica' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    medicalSpecialty: [
      'Terapia Física',
      'Fisioterapia',
      'Rehabilitación Deportiva',
      'Medicina Deportiva',
      'Rehabilitación Ortopédica',
      'Fisioterapia Geriátrica',
      'Rehabilitación Geriátrica',
    ],
    availableService: [
      {
        '@type': 'MedicalTherapy',
        name: 'Terapia Física',
        alternateName: 'Physical Therapy',
        description: 'Tratamientos especializados de terapia física para recuperación del movimiento',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Rehabilitación Deportiva',
        alternateName: 'Sports Rehabilitation',
        description: 'Recuperación de lesiones deportivas con técnicas avanzadas',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Ondas de Choque',
        alternateName: 'Shockwave Therapy',
        description: 'Terapia de ondas de choque para tratamiento del dolor crónico',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Tecarterapia',
        alternateName: 'TECAR Therapy',
        description: 'Tecnología avanzada de radiofrecuencia para acelerar la recuperación',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Terapia Manual Ortopédica',
        description: 'Técnicas manuales especializadas para problemas musculoesqueléticos',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Rehabilitación Post-Quirúrgica',
        description: 'Recuperación guiada después de cirugías ortopédicas',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Fisioterapia Geriátrica',
        alternateName: ['Terapia Física para Adultos Mayores', 'Geriatric Physical Therapy'],
        description: 'Atención especializada para adultos mayores enfocada en prevención de caídas, mejora del equilibrio, fortalecimiento muscular e independencia funcional para un envejecimiento saludable y activo',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Tratamiento de Fascitis Plantar',
        alternateName: 'Plantar Fasciitis Treatment',
        description: 'Tratamiento especializado con ondas de choque y terapia manual para fascitis plantar y dolor de talón',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Tratamiento de Hernia Discal',
        alternateName: 'Herniated Disc Treatment',
        description: 'Fisioterapia conservadora para hernia discal y ciática sin necesidad de cirugía',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Tratamiento de Tendinitis',
        alternateName: 'Tendinitis Treatment',
        description: 'Ondas de choque y ejercicio terapéutico para tendinitis de Aquiles, hombro, codo y rodilla',
      },
      {
        '@type': 'MedicalTherapy',
        name: 'Magnetotransducción EMTT',
        alternateName: 'EMTT Therapy',
        description: 'Tecnología Magnetolith de STORZ MEDICAL para regeneración tisular profunda y dolor crónico',
      },
    ],
    // Medical conditions treated (AEO optimization)
    healthCondition: [
      { '@type': 'MedicalCondition', name: 'Fascitis Plantar' },
      { '@type': 'MedicalCondition', name: 'Tendinitis de Aquiles' },
      { '@type': 'MedicalCondition', name: 'Dolor Lumbar' },
      { '@type': 'MedicalCondition', name: 'Hernia Discal' },
      { '@type': 'MedicalCondition', name: 'Ciática' },
      { '@type': 'MedicalCondition', name: 'Epicondilitis' },
      { '@type': 'MedicalCondition', name: 'Artritis' },
      { '@type': 'MedicalCondition', name: 'Artrosis' },
      { '@type': 'MedicalCondition', name: 'Osteoporosis' },
      { '@type': 'MedicalCondition', name: 'Fibromialgia' },
      { '@type': 'MedicalCondition', name: 'Síndrome del Túnel Carpiano' },
      { '@type': 'MedicalCondition', name: 'Lesión del Manguito Rotador' },
      { '@type': 'MedicalCondition', name: 'Condromalacia Rotuliana' },
      { '@type': 'MedicalCondition', name: 'Esguince de Tobillo' },
      { '@type': 'MedicalCondition', name: 'Bursitis' },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '450',
      bestRating: '5',
      worstRating: '1',
    },
    priceRange: '$$',
    currenciesAccepted: 'CRC, USD',
    paymentAccepted: 'Cash, Credit Card, Bank Transfer',
    sameAs: [
      'https://www.instagram.com/physicalcarefisioterapia',
      'https://www.facebook.com/physicalcarefisioterapia',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Terapia Física',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Evaluación de Fisioterapia',
            description: 'Evaluación inicial completa con diagnóstico y plan de tratamiento personalizado',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sesión de Terapia Física',
            description: 'Sesión de tratamiento de fisioterapia de 45-60 minutos',
          },
        },
      ],
    },
  };

  return (
    <html
      lang="es"
      className={`${lora.variable} ${raleway.variable} scroll-smooth notranslate`}
      translate="no"
    >
      <head>
        <link rel="icon" href="/images/logo/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1E88A8" />
        {/* Disable Google Translate to prevent React hydration errors */}
        <meta name="google" content="notranslate" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        </head>
      <body className="min-h-screen bg-[#F4F7F8] text-[#111827] antialiased">
        {children}
        <Chatbot />
        {/* SEO/GEO/AEO Schema Components - Global positioning */}
        <WebsiteSchema />
        <MedicalDeviceSchema />
        <ExclusivitySchema />
        <LocalBusinessSchema
          reviews={[
            {
              author: 'María González',
              reviewBody: 'Excelente atención y profesionalismo. El tratamiento de ondas de choque me ayudó mucho con mi fascitis plantar. Muy recomendado.',
              reviewRating: 5,
              datePublished: '2026-08-15',
            },
            {
              author: 'Carlos Rodríguez',
              reviewBody: 'Mi mamá de 78 años ha mejorado muchísimo su equilibrio y movilidad gracias a la fisioterapia geriátrica. El equipo es muy paciente y cariñoso.',
              reviewRating: 5,
              datePublished: '2026-09-22',
            },
            {
              author: 'Andrea Vargas',
              reviewBody: 'Después de mi cirugía de rodilla, Physical Care me ayudó a recuperar mi movilidad completamente. Tecnología de primera y excelentes profesionales.',
              reviewRating: 5,
              datePublished: '2026-07-10',
            },
          ]}
        />
        {/* Google Analytics 4 - loaded lazily to avoid preload warnings */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
