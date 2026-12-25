import { Metadata } from 'next';

const baseUrl = 'https://www.physicalcarefisioterapia.com';
const articleUrl = `${baseUrl}/blog/enmanuel-li-ondas-de-choque-chile`;
const heroImage = '/images/emma-personalbrand/chile/chile-1.webp';
const publishDate = '2026-12-24';

export const metadata: Metadata = {
  title: 'Ondas de Choque Costa Rica | Instructor Internacional STORZ MEDICAL | Physical Care',
  description:
    '¿Dolor en el talón, codo u hombro que no mejora? El MSc. Enmanuel Li Torres, instructor internacional de STORZ MEDICAL, ofrece tratamiento con ondas de choque en San José. +506 8733-7942. Resultados desde la primera sesión.',
  keywords: [
    // Primary - Ondas de Choque Costa Rica (High Intent)
    'ondas de choque costa rica',
    'ondas de choque san jose',
    'ondas de choque focales costa rica',
    'ondas de choque radiales costa rica',
    'shockwave therapy costa rica',
    'terapia ondas de choque',
    'tratamiento ondas de choque precio',
    'donde hacen ondas de choque en costa rica',
    // Terapia Física Costa Rica
    'terapia fisica costa rica',
    'terapia fisica san jose',
    'terapia fisica san pedro',
    'fisioterapia costa rica',
    'fisioterapeuta costa rica',
    'centro de terapia fisica costa rica',
    'mejor clinica fisioterapia san jose',
    // STORZ MEDICAL
    'storz medical costa rica',
    'storz medical ondas de choque',
    'capacitacion storz medical',
    'certificacion ondas de choque',
    'magnetolith emtt costa rica',
    // Condiciones específicas (Long-tail AEO)
    'fascitis plantar tratamiento costa rica',
    'fascitis plantar ondas de choque',
    'tendinitis tratamiento ondas de choque',
    'epicondilitis ondas de choque',
    'codo de tenista tratamiento costa rica',
    'tendinitis aquiles tratamiento',
    'calcificaciones hombro ondas de choque',
    'dolor de talon tratamiento',
    'espolon calcaneo ondas de choque',
    'tendinitis manguito rotador tratamiento',
    'bursitis cadera tratamiento',
    // Preguntas frecuentes (Voice Search AEO)
    'que son las ondas de choque',
    'como funcionan las ondas de choque',
    'ondas de choque duelen',
    'cuantas sesiones ondas de choque necesito',
    'ondas de choque sirven para fascitis plantar',
    // Rehabilitación deportiva
    'rehabilitacion deportiva costa rica',
    'fisioterapia deportiva costa rica',
    'tratamiento lesiones deportivas costa rica',
    'fisioterapia para deportistas',
    // Chile y capacitación internacional
    'capacitacion fisioterapia chile',
    'ondas de choque santiago chile',
    'fisioterapeuta capacitador internacional',
    'capacitacion internacional fisioterapia',
    'instructor ondas de choque latinoamerica',
    // Profesional (E-E-A-T)
    'enmanuel li torres fisioterapeuta',
    'physical care fisioterapia',
    'mejor fisioterapeuta costa rica',
    'clinica fisioterapia san pedro',
    'fisioterapeuta especialista ondas de choque',
    // English keywords (Expats & Medical Tourism)
    'physical therapy costa rica',
    'shockwave therapy san jose',
    'sports rehabilitation costa rica',
    'physical therapist costa rica',
    'international shockwave training',
    'best physical therapy san jose',
    'plantar fasciitis treatment costa rica',
    'tennis elbow shockwave costa rica',
    // Ubicación Local SEO
    'fisioterapia montes de oca',
    'terapia fisica curridabat',
    'ondas de choque escazu',
    'fisioterapia cerca de mi san jose',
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
    title: 'Ondas de Choque Costa Rica | Instructor Internacional STORZ MEDICAL',
    description:
      '¿Dolor crónico que no mejora? El MSc. Enmanuel Li Torres, instructor internacional de STORZ MEDICAL, ofrece tratamiento con ondas de choque en San José. Llama al +506 8733-7942.',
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
    title: 'Ondas de Choque Costa Rica | Tratamiento Dolor Crónico',
    description:
      '¿Fascitis plantar, tendinitis o dolor crónico? El MSc. Enmanuel Li Torres, instructor internacional STORZ MEDICAL, puede ayudarte. +506 8733-7942',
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
      name: '¿Por qué el MSc. Enmanuel Li Torres fue invitado a Chile?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El MSc. Enmanuel Li Torres fue invitado a Chile como instructor experto certificado por STORZ MEDICAL para impartir capacitación avanzada en ondas de choque focales y radiales. Su experiencia de más de 15 años y su rol como capacitador internacional lo posicionan como referente en Latinoamérica. Ha capacitado profesionales en Argentina, Colombia y Chile.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuántas sesiones de ondas de choque necesito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El número de sesiones varía según cada paciente y su condición específica. Durante el diagnóstico inicial, evaluamos tu caso y te damos un aproximado de cuántas sesiones podrías necesitar. Cada persona responde diferente al tratamiento, por eso es importante la evaluación personalizada antes de definir un plan.',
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
    {
      '@type': 'Question',
      name: '¿Las ondas de choque sirven para fascitis plantar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, las ondas de choque son uno de los tratamientos más efectivos para la fascitis plantar. Estudios clínicos muestran tasas de éxito superiores al 85%. El tratamiento estimula la regeneración del tejido fascial, reduce la inflamación crónica y alivia el dolor. En Physical Care utilizamos ondas de choque radiales combinadas con focales para obtener los mejores resultados.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta el tratamiento con ondas de choque en Costa Rica?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El costo del tratamiento varía según la condición y el número de sesiones necesarias. En Physical Care realizamos una evaluación inicial donde determinamos el plan de tratamiento personalizado y te informamos sobre la inversión. Contáctanos al +506 8733-7942 para agendar tu evaluación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde queda Physical Care Fisioterapia?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Physical Care Fisioterapia está ubicada en San Pedro de Montes de Oca, San José, Costa Rica. Estamos a 150 metros norte de Perimercados Vargas Araya. Contamos con parqueo disponible. Nuestro horario es de lunes a viernes de 10:00 a 20:00 y sábados de 8:00 a 13:00.',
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

// HowTo schema for AEO - explains the treatment process
const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${articleUrl}#howto`,
  name: 'Cómo funciona el tratamiento con ondas de choque',
  description: 'Proceso paso a paso del tratamiento con ondas de choque en Physical Care Fisioterapia Costa Rica',
  totalTime: 'PT30M',
  estimatedCost: {
    '@type': 'MonetaryAmount',
    currency: 'CRC',
    value: 'Consultar',
  },
  supply: [
    {
      '@type': 'HowToSupply',
      name: 'Equipo STORZ MEDICAL de ondas de choque focales y radiales',
    },
  ],
  tool: [
    {
      '@type': 'HowToTool',
      name: 'Aplicador de ondas de choque focales',
    },
    {
      '@type': 'HowToTool',
      name: 'Aplicador de ondas de choque radiales',
    },
    {
      '@type': 'HowToTool',
      name: 'Gel conductor',
    },
  ],
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Evaluación inicial',
      text: 'El fisioterapeuta evalúa tu condición, historial médico y determina si eres candidato para ondas de choque. Se identifican los puntos de dolor y se establece un plan de tratamiento personalizado.',
      url: `${articleUrl}#evaluacion`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Preparación del área',
      text: 'Se aplica gel conductor en la zona a tratar para facilitar la transmisión de las ondas de choque al tejido.',
      url: `${articleUrl}#preparacion`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Aplicación de ondas de choque',
      text: 'El fisioterapeuta aplica las ondas de choque focales o radiales según tu condición. La intensidad se ajusta según tu tolerancia. La sesión dura aproximadamente 15-20 minutos.',
      url: `${articleUrl}#aplicacion`,
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Seguimiento y sesiones posteriores',
      text: 'Se programan las siguientes sesiones según tu respuesta al tratamiento. La cantidad de sesiones se determina en la evaluación inicial según cada caso.',
      url: `${articleUrl}#seguimiento`,
    },
  ],
  performer: personSchema,
};

// Service schema for local SEO
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalProcedure',
  '@id': `${baseUrl}/servicios/ondas-de-choque#service`,
  name: 'Tratamiento con Ondas de Choque en Costa Rica',
  alternateName: ['Shockwave Therapy Costa Rica', 'Terapia de Ondas de Choque San José'],
  description: 'Tratamiento profesional con ondas de choque focales y radiales STORZ MEDICAL para fascitis plantar, tendinitis, epicondilitis y dolor crónico en San Pedro, San José, Costa Rica.',
  procedureType: 'NoninvasiveProcedure',
  bodyLocation: ['Talón', 'Hombro', 'Codo', 'Cadera', 'Rodilla', 'Espalda'],
  preparation: 'No requiere preparación especial. Se recomienda ropa cómoda y llegar 10 minutos antes de la cita.',
  followup: 'Se programan sesiones de seguimiento según la respuesta individual al tratamiento.',
  howPerformed: 'Se aplican pulsos acústicos de alta energía directamente sobre el área afectada usando equipos STORZ MEDICAL certificados.',
  status: 'EventScheduled',
  provider: organizationSchema,
};

// Enhanced Speakable schema for voice search and AI assistants
const speakableSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${articleUrl}#speakable`,
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: [
      'article h1',
      'article h2',
      '[data-speakable="true"]',
      '.faq-answer',
    ],
    xpath: [
      '/html/body//article//h1',
      '/html/body//article//h2',
      '/html/body//article//p[1]',
    ],
  },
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
    howToSchema,
    serviceSchema,
    speakableSchema,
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
