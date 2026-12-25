import { Metadata } from 'next';

const baseUrl = 'https://www.physicalcarefisioterapia.com';
const articleUrl = `${baseUrl}/blog/enmanuel-li-ondas-de-choque-chile`;
const heroImage = '/images/emma-personalbrand/chile/chile-1.webp';
const publishDate = '2026-12-24';

export const metadata: Metadata = {
  title: 'Fisioterapeuta Costarricense Imparte Capacitación en Ondas de Choque en Chile | Physical Care',
  description:
    'El MSc. Enmanuel Li Torres fue invitado a Chile como instructor experto para impartir capacitación en ondas de choque STORZ MEDICAL. Conoce cómo su expertise internacional beneficia a pacientes en Costa Rica.',
  keywords: [
    // Primary - Ondas de Choque Costa Rica
    'ondas de choque costa rica',
    'ondas de choque san jose',
    'ondas de choque focales costa rica',
    'ondas de choque radiales costa rica',
    'shockwave therapy costa rica',
    'terapia ondas de choque',
    // Terapia Física Costa Rica
    'terapia fisica costa rica',
    'terapia fisica san jose',
    'terapia fisica san pedro',
    'fisioterapia costa rica',
    'fisioterapeuta costa rica',
    'centro de terapia fisica costa rica',
    // STORZ MEDICAL
    'storz medical costa rica',
    'storz medical ondas de choque',
    'capacitacion storz medical',
    'certificacion ondas de choque',
    // Tratamientos específicos
    'fascitis plantar tratamiento costa rica',
    'tendinitis tratamiento ondas de choque',
    'epicondilitis ondas de choque',
    'tendinitis aquiles tratamiento',
    'calcificaciones hombro ondas de choque',
    // Rehabilitación deportiva
    'rehabilitacion deportiva costa rica',
    'fisioterapia deportiva costa rica',
    'tratamiento lesiones deportivas costa rica',
    // Chile y capacitación internacional
    'capacitacion fisioterapia chile',
    'ondas de choque santiago chile',
    'fisioterapeuta capacitador internacional',
    'capacitacion internacional fisioterapia',
    // Profesional
    'enmanuel li torres fisioterapeuta',
    'physical care fisioterapia',
    'mejor fisioterapeuta costa rica',
    'clinica fisioterapia san pedro',
    // English keywords
    'physical therapy costa rica',
    'shockwave therapy san jose',
    'sports rehabilitation costa rica',
    'physical therapist costa rica',
    'international shockwave training',
  ],
  authors: [
    {
      name: 'MSc. Enmanuel Li Torres',
      url: `${baseUrl}/enmanuel-li`,
    },
  ],
  alternates: {
    canonical: articleUrl,
    languages: {
      'es-CR': articleUrl,
      'es': articleUrl,
    },
  },
  openGraph: {
    title: 'Fisioterapeuta Costarricense Imparte Capacitación en Ondas de Choque en Chile',
    description:
      'El MSc. Enmanuel Li Torres fue invitado a Chile como instructor experto en ondas de choque STORZ MEDICAL. Conoce cómo su expertise internacional beneficia a pacientes en Costa Rica.',
    url: articleUrl,
    siteName: 'Physical Care Fisioterapia',
    locale: 'es_CR',
    type: 'article',
    publishedTime: publishDate,
    authors: ['MSc. Enmanuel Li Torres'],
    section: 'Capacitación Internacional',
    tags: ['ondas de choque', 'fisioterapia', 'STORZ MEDICAL', 'Chile', 'Costa Rica', 'capacitación'],
    images: [
      {
        url: `${baseUrl}${heroImage}`,
        width: 1200,
        height: 630,
        alt: 'MSc. Enmanuel Li Torres en capacitación de ondas de choque en Chile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instructor Experto en Ondas de Choque - Capacitación en Chile',
    description:
      'El MSc. Enmanuel Li Torres fue invitado como instructor experto a Chile para impartir capacitación en ondas de choque. Expertise de clase mundial en Costa Rica.',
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
  category: 'Healthcare',
  classification: 'Physical Therapy',
};

// Structured data schemas optimized for SEO, GEO, and AEO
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
      name: 'Capacitación en Ondas de Choque en Chile',
      item: articleUrl,
    },
  ],
};

// Person schema for E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${baseUrl}/enmanuel-li#person`,
  name: 'MSc. Enmanuel Li Torres',
  givenName: 'Enmanuel',
  familyName: 'Li Torres',
  honorificPrefix: 'MSc.',
  jobTitle: 'Director Clínico y Fisioterapeuta Especialista',
  description: 'Fisioterapeuta especialista en ondas de choque y rehabilitación deportiva con más de 15 años de experiencia clínica. Director clínico de Physical Care Fisioterapia en Costa Rica. Instructor internacional certificado por STORZ MEDICAL, ha impartido capacitaciones en Argentina, Colombia y Chile.',
  worksFor: {
    '@type': 'MedicalClinic',
    name: 'Physical Care Fisioterapia',
    url: baseUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Pedro',
      addressRegion: 'San José',
      addressCountry: 'Costa Rica',
    },
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Universidad de Costa Rica',
  },
  knowsAbout: [
    'Ondas de Choque',
    'Ondas de Choque Focales',
    'Ondas de Choque Radiales',
    'Terapia Física',
    'Fisioterapia',
    'Rehabilitación Deportiva',
    'STORZ MEDICAL',
    'Magnetolith EMTT',
    'Shockwave Therapy',
    'Fascitis Plantar',
    'Tendinopatías',
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Maestría en Ciencias',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: 'Fisioterapeuta Licenciado',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: 'Certificación STORZ MEDICAL en Ondas de Choque',
    },
  ],
  url: `${baseUrl}/enmanuel-li`,
  sameAs: [
    'https://www.instagram.com/physicalcarefisioterapia',
    'https://www.linkedin.com/in/enmanuel-li-torres',
  ],
};

// Organization schema for the clinic
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  '@id': `${baseUrl}/#clinic`,
  name: 'Physical Care Fisioterapia',
  alternateName: ['Physical Care', 'Ondas de Choque Costa Rica', 'Fisioterapia San Pedro Costa Rica'],
  url: baseUrl,
  logo: `${baseUrl}/images/logo/logo-removedbg.png`,
  image: `${baseUrl}/images/sesion1/Physical Care Fisioterapia-1.webp`,
  description:
    'Centro líder en ondas de choque y terapia física en Costa Rica. Único con tecnología Magnetolith EMTT de STORZ MEDICAL. Especialistas en tratamiento de fascitis plantar, tendinopatías, rehabilitación deportiva y dolor crónico en San Pedro de Montes de Oca, San José.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '150m norte de Perimercados Vargas Araya',
    addressLocality: 'San Pedro de Montes de Oca',
    addressRegion: 'San José',
    postalCode: '11501',
    addressCountry: 'CR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 9.9400154,
    longitude: -84.0341901,
  },
  telephone: '+506 8733-7942',
  email: 'gerencia@physicalcarefisioterapia.com',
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
  areaServed: [
    { '@type': 'Country', name: 'Costa Rica' },
    { '@type': 'City', name: 'San José' },
    { '@type': 'City', name: 'San Pedro' },
    { '@type': 'City', name: 'Montes de Oca' },
    { '@type': 'City', name: 'Curridabat' },
    { '@type': 'City', name: 'Heredia' },
    { '@type': 'City', name: 'Cartago' },
  ],
  medicalSpecialty: [
    'PhysicalTherapy',
    'Rehabilitation',
    'SportsTherapy',
    'Orthopedics',
  ],
  availableService: [
    {
      '@type': 'MedicalTherapy',
      name: 'Ondas de Choque Focales',
      alternateName: 'Focused Shockwave Therapy',
      description: 'Tratamiento con ondas de choque focales STORZ MEDICAL para tendinopatías, fascitis plantar y calcificaciones.',
    },
    {
      '@type': 'MedicalTherapy',
      name: 'Ondas de Choque Radiales',
      alternateName: 'Radial Shockwave Therapy',
      description: 'Terapia con ondas de choque radiales para dolor muscular, trigger points y lesiones crónicas.',
    },
    {
      '@type': 'MedicalTherapy',
      name: 'Magnetolith EMTT',
      alternateName: 'Electromagnetic Transduction Therapy',
      description: 'Único en Costa Rica. Tecnología de magnetotransducción para regeneración tisular profunda.',
    },
  ],
};

// Article schema optimized for AEO
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${articleUrl}#article`,
  headline: 'Physical Care en Chile: Instructor Experto Imparte Capacitación en Ondas de Choque STORZ MEDICAL',
  alternativeHeadline: 'Fisioterapeuta Costarricense Invitado como Instructor en Ondas de Choque en Chile',
  description:
    'El MSc. Enmanuel Li Torres, director de Physical Care Fisioterapia, fue invitado a Chile como instructor experto para impartir capacitación en ondas de choque STORZ MEDICAL. Su expertise internacional beneficia directamente a los pacientes en Costa Rica.',
  image: {
    '@type': 'ImageObject',
    url: `${baseUrl}${heroImage}`,
    width: 1200,
    height: 630,
    caption: 'MSc. Enmanuel Li Torres durante su capacitación en ondas de choque en Chile',
  },
  author: personSchema,
  publisher: organizationSchema,
  datePublished: publishDate,
  dateModified: publishDate,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': articleUrl,
  },
  inLanguage: 'es-CR',
  articleSection: 'Capacitación Internacional en Fisioterapia',
  wordCount: 1500,
  keywords: [
    'ondas de choque costa rica',
    'ondas de choque focales',
    'ondas de choque radiales',
    'STORZ MEDICAL',
    'fascitis plantar',
    'tendinitis tratamiento',
    'fisioterapia chile',
    'capacitación internacional',
    'shockwave therapy costa rica',
  ],
  about: [
    {
      '@type': 'MedicalTherapy',
      name: 'Ondas de Choque',
      alternateName: 'Shockwave Therapy',
      description: 'Tratamiento con pulsos acústicos de alta energía para regeneración tisular y alivio del dolor.',
    },
    {
      '@type': 'Thing',
      name: 'Capacitación STORZ MEDICAL',
      description: 'Programa de formación avanzada en tecnologías de ondas de choque impartido por STORZ MEDICAL.',
    },
    {
      '@type': 'Event',
      name: 'Capacitación en Ondas de Choque en Chile',
      description: 'Programa de capacitación avanzada en ondas de choque focales y radiales en Santiago de Chile.',
      location: {
        '@type': 'Country',
        name: 'Chile',
      },
      organizer: {
        '@type': 'Organization',
        name: 'STORZ MEDICAL',
      },
    },
  ],
  mentions: [
    {
      '@type': 'Organization',
      name: 'STORZ MEDICAL',
      url: 'https://www.storzmedical.com',
      description: 'Empresa suiza líder mundial en tecnología de ondas de choque y dispositivos médicos.',
    },
    {
      '@type': 'City',
      name: 'Santiago',
      containedInPlace: {
        '@type': 'Country',
        name: 'Chile',
      },
      description: 'Ciudad donde se realizó la capacitación avanzada en ondas de choque.',
    },
    {
      '@type': 'MedicalCondition',
      name: 'Fascitis Plantar',
      description: 'Inflamación del tejido conectivo en la planta del pie, tratada eficazmente con ondas de choque.',
    },
    {
      '@type': 'MedicalCondition',
      name: 'Tendinopatía',
      description: 'Lesiones de los tendones que responden muy bien al tratamiento con ondas de choque.',
    },
  ],
  citation: [
    {
      '@type': 'Organization',
      name: 'STORZ MEDICAL',
      url: 'https://www.storzmedical.com',
    },
  ],
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['article h1', 'article h2', 'article p:first-of-type'],
  },
};

// FAQ schema for AEO (Answer Engine Optimization)
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${articleUrl}#faq`,
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué son las ondas de choque y cómo funcionan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las ondas de choque son pulsos acústicos de alta energía que estimulan la regeneración tisular, aumentan el flujo sanguíneo y reducen el dolor. Existen dos tipos principales: focales (para tratamiento de puntos específicos profundos) y radiales (para áreas más amplias y superficiales). Son muy efectivas para tendinopatías, fascitis plantar, epicondilitis y calcificaciones.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde conseguir tratamiento de ondas de choque en Costa Rica?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Physical Care Fisioterapia, ubicada en San Pedro de Montes de Oca, San José, ofrece tratamiento con ondas de choque focales y radiales STORZ MEDICAL. El equipo está liderado por el MSc. Enmanuel Li Torres, quien cuenta con certificación internacional y capacitación en Chile en estas tecnologías. Contacta al +506 8733-7942.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué el MSc. Enmanuel Li Torres viajó a Chile para capacitarse?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El MSc. Enmanuel Li Torres viajó a Chile para recibir capacitación avanzada en ondas de choque focales y radiales de STORZ MEDICAL. Chile es un centro importante de formación en Latinoamérica para estas tecnologías. Esta capacitación le permite aplicar los protocolos más actualizados y técnicas de vanguardia en Costa Rica.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuántas sesiones de ondas de choque necesito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Generalmente se requieren entre 3 y 6 sesiones de ondas de choque, con una semana de intervalo entre cada sesión. El número exacto depende de la condición a tratar, su severidad y la respuesta individual. Durante la evaluación inicial, el fisioterapeuta establece un plan personalizado con objetivos claros.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Las ondas de choque duelen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las ondas de choque pueden causar molestias durante el tratamiento, especialmente en zonas inflamadas o sensibles. Sin embargo, la intensidad se ajusta según la tolerancia del paciente y la mayoría reporta un dolor manejable. El beneficio terapéutico supera ampliamente la incomodidad temporal del procedimiento.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué condiciones se pueden tratar con ondas de choque?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las ondas de choque son muy efectivas para: fascitis plantar, tendinitis de Aquiles, epicondilitis (codo de tenista), tendinitis del manguito rotador, tendinitis calcificante, síndrome de estrés tibial, bursitis trocantérea, contracturas musculares crónicas y puntos gatillo. También se utilizan en rehabilitación deportiva.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre ondas de choque focales y radiales?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las ondas de choque focales concentran la energía en un punto específico a mayor profundidad (hasta 12cm), ideales para tendones y calcificaciones. Las ondas radiales dispersan la energía en un área más amplia y superficial (hasta 5cm), efectivas para músculos, fascitis y puntos gatillo. En Physical Care utilizamos ambos tipos según la condición.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Physical Care es el único centro con certificación STORZ MEDICAL en Costa Rica?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Physical Care Fisioterapia cuenta con el único equipo Magnetolith EMTT de STORZ MEDICAL en Costa Rica, además de equipos de ondas de choque focales y radiales de la misma marca. El MSc. Enmanuel Li Torres tiene certificación directa de STORZ MEDICAL obtenida en capacitaciones internacionales en Argentina, Colombia y Chile.',
      },
    },
  ],
};

// Medical Webpage schema for healthcare content
const medicalWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalWebPage',
  '@id': `${articleUrl}#webpage`,
  url: articleUrl,
  name: 'Capacitación en Ondas de Choque en Chile - Physical Care Costa Rica',
  description: 'Artículo sobre la capacitación internacional del MSc. Enmanuel Li Torres en ondas de choque STORZ MEDICAL en Chile y cómo beneficia a los pacientes en Costa Rica.',
  inLanguage: 'es-CR',
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'Physical Care Fisioterapia',
    url: baseUrl,
  },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${baseUrl}${heroImage}`,
  },
  datePublished: publishDate,
  dateModified: publishDate,
  author: personSchema,
  specialty: {
    '@type': 'MedicalSpecialty',
    name: 'Physical Therapy and Rehabilitation Medicine',
  },
  audience: {
    '@type': 'MedicalAudience',
    audienceType: 'Patient',
    healthCondition: [
      {
        '@type': 'MedicalCondition',
        name: 'Plantar Fasciitis',
        alternateName: 'Fascitis Plantar',
      },
      {
        '@type': 'MedicalCondition',
        name: 'Tendinopathy',
        alternateName: 'Tendinopatía',
      },
      {
        '@type': 'MedicalCondition',
        name: 'Epicondylitis',
        alternateName: 'Epicondilitis',
      },
    ],
  },
  mainContentOfPage: {
    '@type': 'WebPageElement',
    cssSelector: 'article',
  },
  relatedLink: [
    `${baseUrl}/servicios-especializados`,
    `${baseUrl}/tecnologia-de-rehabilitacion`,
    `${baseUrl}/enmanuel-li`,
    `${baseUrl}/blog/physical-care-argentina-capacitacion-instituciones-deportivas`,
  ],
};

// Video schema for the Chile training video
const videoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': `${articleUrl}#video`,
  name: 'Capacitación en Ondas de Choque STORZ MEDICAL - Chile 2026',
  description: 'Video del MSc. Enmanuel Li Torres durante su capacitación avanzada en ondas de choque en Chile, demostrando técnicas de aplicación con equipos STORZ MEDICAL.',
  thumbnailUrl: `${baseUrl}/images/emma-personalbrand/chile/chile-1.webp`,
  uploadDate: publishDate,
  contentUrl: `${baseUrl}/images/emma-personalbrand/chile/chile-video.webm`,
  duration: 'PT1M30S',
  inLanguage: 'es',
  author: personSchema,
  publisher: organizationSchema,
};

// Combine all schemas into a single JSON-LD graph for better performance
const combinedSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbSchema,
    personSchema,
    organizationSchema,
    articleSchema,
    faqSchema,
    medicalWebPageSchema,
    videoSchema,
  ],
};

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Structured Data - Combined into single script for faster parsing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
      />
      {children}
    </>
  );
}
