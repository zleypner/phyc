import { Metadata } from 'next';
import Script from 'next/script';
import { FAQSchema, EventSchema } from '@/components/seo';

const baseUrl = 'https://www.physicalcarefisioterapia.com';
const articleUrl = `${baseUrl}/blog/mas-alla-del-dolor-fisioterapia-costa-rica`;
const heroImage = '/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52 (3).jpeg';
const publishDate = '2026-10-14';
const modifiedDate = '2026-12-10';

// Extended keywords for better SEO coverage
const keywords = [
  // Spanish - Primary
  'fisioterapia avanzada Costa Rica',
  'fisioterapia San Pedro Costa Rica',
  'fisioterapia Montes de Oca',
  'ondas de choque Costa Rica',
  'Magnetolith Costa Rica',
  'magnetotransducción EMTT',
  'tratamiento manguito rotador Costa Rica',
  'rehabilitación de hombro',
  'tratamiento tendinitis Costa Rica',
  'fisioterapia deportiva Costa Rica',
  'dolor de hombro tratamiento',
  'rehabilitación musculoesquelética',
  'fisioterapia para dolor persistente',
  'dónde tratar lesión manguito rotador Costa Rica',
  'qué es Magnetolith',
  'fisioterapia dolor hombro que no desaparece',
  'ondas de choque San José Costa Rica',
  // Spanish - Secondary (AEO)
  'mecanotransducción fisioterapia',
  'EMTT terapia Costa Rica',
  'ondas de choque focales',
  'ondas de choque radiales',
  'tendinopatía supraespinoso tratamiento',
  'dolor crónico hombro fisioterapia',
  'rehabilitación post quirúrgica hombro',
  'congreso ISMST fisioterapia',
  'STORZ Medical Costa Rica',
  // English - International SEO
  'advanced physical therapy Costa Rica',
  'shockwave therapy Costa Rica',
  'rotator cuff treatment Costa Rica',
  'EMTT therapy',
  'Magnetolith treatment',
  'shoulder pain physical therapy',
  'sports rehabilitation Costa Rica',
];

// FAQ items for schema (AEO optimization)
const faqItems = [
  {
    question: '¿Qué es la fisioterapia avanzada?',
    answer:
      'Es un término utilizado para describir programas de rehabilitación que integran evaluación clínica, ejercicio terapéutico y, cuando corresponde, tecnologías complementarias como ondas de choque y EMTT. No representa por sí mismo una especialidad médica reconocida.',
  },
  {
    question: '¿Qué es Magnetolith y cómo funciona?',
    answer:
      'MAGNETOLITH es un equipo de STORZ MEDICAL utilizado para aplicar terapia de magnetotransducción extracorpórea (EMTT), mediante campos electromagnéticos variables de alta intensidad que inducen respuestas biológicas en los tejidos musculoesqueléticos.',
  },
  {
    question: '¿Para qué sirven las ondas de choque en fisioterapia?',
    answer:
      'Las ondas de choque pueden utilizarse en determinadas condiciones musculoesqueléticas, especialmente tendinopatías como fascitis plantar, epicondilitis y lesiones del manguito rotador. Su indicación depende del diagnóstico y de la evidencia clínica disponible.',
  },
  {
    question: '¿La fisioterapia puede ayudar con una lesión del manguito rotador?',
    answer:
      'Sí. Muchos pacientes con problemas del manguito rotador pueden beneficiarse de programas de rehabilitación conservadora que incluyen ejercicio terapéutico, terapia manual y tecnologías como ondas de choque y EMTT. La elección del tratamiento depende de la evaluación profesional.',
  },
  {
    question: '¿Cuántas sesiones de fisioterapia necesito para el dolor de hombro?',
    answer:
      'La cantidad de sesiones depende del diagnóstico, la severidad de la lesión, la evolución del paciente y los objetivos funcionales. En la serie clínica presentada por Physical Care, los pacientes mostraron mejoras significativas entre la quinta y décima sesión.',
  },
  {
    question: '¿Dónde encontrar fisioterapia con ondas de choque y EMTT en Costa Rica?',
    answer:
      'Physical Care Fisioterapia, ubicada en San Pedro de Montes de Oca, San José, Costa Rica, ofrece servicios de fisioterapia con tecnologías avanzadas como ondas de choque focales/radiales y Magnetolith EMTT para el tratamiento de lesiones musculoesqueléticas.',
  },
];

export const metadata: Metadata = {
  title: 'Fisioterapia Avanzada en Costa Rica: EMTT, Magnetolith y Ondas de Choque | Physical Care',
  description:
    'El MSc. Enmanuel Li Torres presentó en el congreso ISMST-OCC 2026 un enfoque innovador de rehabilitación que combina Magnetolith EMTT, ondas de choque y ejercicio terapéutico para tratar dolor de hombro, manguito rotador y lesiones persistentes en Costa Rica.',
  keywords: keywords,
  authors: [
    {
      name: 'MSc. Enmanuel Li Torres',
      url: `${baseUrl}/enmanuel-li`,
    },
  ],
  creator: 'MSc. Enmanuel Li Torres',
  publisher: 'Physical Care Fisioterapia',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'Más allá del dolor: fisioterapia avanzada, Magnetolith y ondas de choque en Costa Rica',
    description:
      'Descubra el enfoque de rehabilitación presentado por Physical Care en el congreso internacional ISMST-OCC 2026 en Colombia. Casos clínicos de manguito rotador tratados con EMTT y ondas de choque.',
    url: articleUrl,
    siteName: 'Physical Care Fisioterapia',
    locale: 'es_CR',
    type: 'article',
    publishedTime: publishDate,
    modifiedTime: modifiedDate,
    authors: ['MSc. Enmanuel Li Torres'],
    section: 'Investigación y Fisioterapia',
    tags: keywords.slice(0, 10),
    images: [
      {
        url: `${baseUrl}${heroImage}`,
        width: 1200,
        height: 630,
        alt: 'MSc. Enmanuel Li Torres presentando sobre mecanotransducción multimodal en el congreso ISMST-OCC 2026 en Barranquilla, Colombia',
      },
      {
        url: `${baseUrl}/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52.jpeg`,
        width: 1200,
        height: 630,
        alt: 'Explicación de la sinergia multimodal ESWT, EMTT y ejercicio terapéutico',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fisioterapia Avanzada: EMTT y Ondas de Choque en Costa Rica',
    description:
      'Conozca cómo Physical Care combina Magnetolith EMTT, ondas de choque y ejercicio terapéutico para tratar lesiones del manguito rotador y dolor persistente.',
    images: [`${baseUrl}${heroImage}`],
    creator: '@physicalcarecr',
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
};

// Structured data schemas
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Inicio',
      item: baseUrl,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: `${baseUrl}/blog`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Fisioterapia avanzada Costa Rica',
      item: articleUrl,
    },
  ],
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'MSc. Enmanuel Li Torres',
  jobTitle: 'Director Clínico y General',
  worksFor: {
    '@type': 'MedicalClinic',
    name: 'Physical Care Fisioterapia',
    url: baseUrl,
  },
  url: `${baseUrl}/enmanuel-li`,
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Physical Care Fisioterapia',
  url: baseUrl,
  logo: `${baseUrl}/images/logo/logo-removedbg.png`,
  image: `${baseUrl}/images/sesion1/Physical Care Fisioterapia-1.webp`,
  description:
    'Clínica de fisioterapia especializada en rehabilitación musculoesquelética, ondas de choque, Magnetolith EMTT y tratamiento de lesiones deportivas en San Pedro de Montes de Oca, Costa Rica.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '150m norte de Perimercados Vargas Araya',
    addressLocality: 'San Pedro de Montes de Oca',
    addressRegion: 'San José',
    addressCountry: 'CR',
  },
  telephone: '+506 8733-7942',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '13:00',
    },
  ],
  priceRange: '$$',
  medicalSpecialty: [
    'PhysicalTherapy',
    'Rehabilitation',
    'SportsTherapy',
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Más allá del dolor: fisioterapia avanzada, Magnetolith y ondas de choque en Costa Rica',
  description:
    'El MSc. Enmanuel Li Torres presentó en el congreso ISMST-OCC 2026 un enfoque de rehabilitación que integra magnetotransducción EMTT, ondas de choque y ejercicio terapéutico para lesiones musculoesqueléticas persistentes.',
  image: [
    `${baseUrl}${heroImage}`,
    `${baseUrl}/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.52.jpeg`,
    `${baseUrl}/images/emma-personalbrand/collombia/WhatsApp Image 2026-09-14 at 16.55.53.jpeg`,
  ],
  author: personSchema,
  publisher: organizationSchema,
  datePublished: publishDate,
  dateModified: modifiedDate,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': articleUrl,
  },
  inLanguage: 'es-CR',
  articleSection: 'Investigación y Fisioterapia',
  wordCount: 3500,
  keywords: keywords.slice(0, 15).join(', '),
  // Speakable for voice search (AEO)
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'h2', '.prose p:first-of-type', '.bg-gradient-to-r p'],
  },
  // Citation for scientific credibility
  citation: [
    {
      '@type': 'ScholarlyArticle',
      name: 'Investigación sobre EMTT, células tendinosas y remodelación de matriz extracelular',
      author: 'Mancini I. y colaboradores',
      datePublished: '2025',
      isPartOf: { '@type': 'Periodical', name: 'Journal of Orthopaedic Research' },
    },
    {
      '@type': 'ScholarlyArticle',
      name: 'Ensayo controlado sobre EMTT en tendinopatía del manguito rotador',
      author: 'Gerdesmeyer L. y colaboradores',
      datePublished: '2023',
      isPartOf: { '@type': 'Periodical', name: 'American Journal of Sports Medicine' },
    },
  ],
  about: [
    {
      '@type': 'MedicalTherapy',
      name: 'Magnetotransducción extracorpórea (EMTT)',
      description: 'Tecnología que utiliza campos electromagnéticos variables de alta intensidad para inducir estímulos bioeléctricos en los tejidos musculoesqueléticos.',
      medicalSpecialty: 'PhysicalTherapy',
    },
    {
      '@type': 'MedicalTherapy',
      name: 'Ondas de choque extracorpóreas (ESWT)',
      description: 'Impulsos acústicos utilizados en el tratamiento de condiciones musculoesqueléticas como tendinopatías, fascitis plantar y lesiones del manguito rotador.',
      medicalSpecialty: 'PhysicalTherapy',
    },
    {
      '@type': 'MedicalCondition',
      name: 'Lesión del manguito rotador',
      description: 'Condición que afecta los músculos y tendones que estabilizan el hombro, causando dolor y limitación funcional.',
    },
  ],
  // Accessibility
  isAccessibleForFree: true,
};

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Structured Data - Core Schemas */}
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        strategy="afterInteractive"
      />

      {/* FAQ Schema - AEO Optimization */}
      <FAQSchema faqs={faqItems} id="article-faq-schema" />

      {/* Event Schema - E-E-A-T (Congress presentation credibility) */}
      <EventSchema
        name="Congreso Internacional ISMST-OCC 2026: Mecanotransducción Multimodal en Fisioterapia"
        description="Presentación científica sobre mecanotransducción multimodal en condiciones musculoesqueléticas persistentes, integrando EMTT, ondas de choque y ejercicio terapéutico. Casos clínicos de Physical Care Fisioterapia."
        startDate="2026-09-14"
        endDate="2026-09-15"
        location={{
          name: 'Centro de Convenciones ISMST-OCC',
          address: 'Barranquilla',
          city: 'Barranquilla',
          country: 'CO',
        }}
        organizer={{
          name: 'ISMST - International Society for Medical Shockwave Treatment',
          url: 'https://www.ismst.com',
        }}
        performer={{
          name: 'MSc. Enmanuel Li Torres',
          jobTitle: 'Director Clínico, Physical Care Fisioterapia',
          url: `${baseUrl}/enmanuel-li`,
          image: `${baseUrl}${heroImage}`,
        }}
        eventType="EducationEvent"
        image={[`${baseUrl}${heroImage}`]}
        keywords={[
          'congreso fisioterapia',
          'ISMST',
          'ondas de choque',
          'EMTT',
          'mecanotransducción',
          'Colombia',
        ]}
        id="congress-event-schema"
      />

      {children}
    </>
  );
}
