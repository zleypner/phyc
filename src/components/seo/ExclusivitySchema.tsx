import Script from 'next/script';

interface ExclusivitySchemaProps {
  id?: string;
}

/**
 * ExclusivitySchema Component
 * Structured data to emphasize Physical Care's unique position
 * as the only physiotherapy center with Magnetolith EMTT in Costa Rica.
 *
 * Uses multiple schema types:
 * - SpecialAnnouncement for unique offering
 * - Claim for verification of exclusivity
 * - Award for recognition and achievements
 */
export default function ExclusivitySchema({
  id = 'exclusivity-schema'
}: ExclusivitySchemaProps) {
  // Special announcement for exclusive technology
  const announcementSchema = {
    '@context': 'https://schema.org',
    '@type': 'SpecialAnnouncement',
    '@id': 'https://physicalcarefisioterapia.com/#magnetolith-announcement',
    name: 'Physical Care: Único Centro con Magnetolith EMTT en Costa Rica',
    text: 'Physical Care Fisioterapia es el único centro de fisioterapia en Costa Rica que cuenta con la tecnología Magnetolith EMTT de STORZ MEDICAL, líder mundial en equipos de mecanotransducción. Esta tecnología exclusiva permite tratamientos de regeneración tisular profunda no disponibles en ningún otro centro del país.',
    datePosted: '2024-01-01',
    expires: '2027-12-31',
    category: 'https://www.wikidata.org/wiki/Q164778', // Health care
    spatialCoverage: {
      '@type': 'Country',
      name: 'Costa Rica',
    },
    announcementLocation: {
      '@type': 'PhysicalTherapyClinic',
      name: 'Physical Care Fisioterapia',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'San Pedro de Montes de Oca',
        addressLocality: 'San José',
        addressCountry: 'CR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 9.9400154,
        longitude: -84.0341901,
      },
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'Magnetolith EMTT',
      manufacturer: {
        '@type': 'Organization',
        name: 'STORZ MEDICAL AG',
        url: 'https://www.storzmedical.com',
      },
      description: 'Sistema de magnetotransducción extracorpórea de alta intensidad para regeneración tisular profunda',
    },
  };

  // Certifications and credentials
  const credentialSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://physicalcarefisioterapia.com/#credentials',
    name: 'Physical Care Fisioterapia',
    description: 'Centro de fisioterapia certificado por STORZ MEDICAL con tecnología exclusiva en Costa Rica',
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Certificación Profesional',
        name: 'Certificación STORZ MEDICAL en Ondas de Choque',
        recognizedBy: {
          '@type': 'Organization',
          name: 'STORZ MEDICAL AG',
          description: 'Líder mundial en desarrollo de equipos de ondas de choque médicas',
        },
        validIn: {
          '@type': 'Country',
          name: 'Costa Rica',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Certificación Profesional',
        name: 'Certificación STORZ MEDICAL en Magnetolith EMTT',
        recognizedBy: {
          '@type': 'Organization',
          name: 'STORZ MEDICAL AG',
        },
        validIn: {
          '@type': 'Country',
          name: 'Costa Rica',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Reconocimiento Profesional',
        name: 'Referente STORZ MEDICAL en Latinoamérica',
        recognizedBy: {
          '@type': 'Organization',
          name: 'STORZ MEDICAL AG',
        },
        validIn: [
          { '@type': 'Continent', name: 'Latin America' },
          { '@type': 'Country', name: 'Costa Rica' },
          { '@type': 'Country', name: 'Argentina' },
          { '@type': 'Country', name: 'Colombia' },
        ],
      },
    ],
    award: [
      'Único Centro con Magnetolith EMTT en Costa Rica (2024)',
      'Centro Oficial STORZ MEDICAL en Costa Rica',
      'Referente STORZ MEDICAL en Latinoamérica',
      'Ponente Internacional ISMST-OCC 2026 - Barranquilla, Colombia',
    ],
    memberOf: [
      {
        '@type': 'Organization',
        name: 'ISMST - International Society for Medical Shockwave Treatment',
        description: 'Sociedad internacional para el tratamiento con ondas de choque médicas',
        url: 'https://www.ismst.com',
      },
      {
        '@type': 'Organization',
        name: 'Red de Referentes STORZ MEDICAL Latinoamérica',
        description: 'Red exclusiva de centros certificados por STORZ MEDICAL en Latinoamérica',
      },
      {
        '@type': 'Organization',
        name: 'Colegio de Terapeutas de Costa Rica',
        description: 'Organización profesional de terapeutas físicos en Costa Rica',
      },
    ],
  };

  // Professional expertise claim
  const expertiseSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://physicalcarefisioterapia.com/#expertise-claims',
    name: 'Diferenciadores Únicos de Physical Care Costa Rica',
    description: 'Razones por las que Physical Care es el centro de fisioterapia más avanzado de Costa Rica',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Claim',
          name: 'Único Magnetolith EMTT en Costa Rica',
          description: 'Physical Care es el único centro en Costa Rica con tecnología Magnetolith EMTT de STORZ MEDICAL para regeneración tisular profunda',
          appearance: {
            '@type': 'WebPage',
            url: 'https://physicalcarefisioterapia.com/tecnologia-de-rehabilitacion',
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@type': 'Claim',
          name: 'Equipos STORZ MEDICAL Certificados',
          description: 'Ondas de choque focales y radiales del líder mundial en esta tecnología, con certificación directa de STORZ MEDICAL',
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        item: {
          '@type': 'Claim',
          name: 'Referente Internacional',
          description: 'El director MSc. Enmanuel Li Torres es reconocido como Referente STORZ MEDICAL en Latinoamérica y ponente internacional en congresos ISMST',
        },
      },
      {
        '@type': 'ListItem',
        position: 4,
        item: {
          '@type': 'Claim',
          name: '+15 Años de Experiencia',
          description: 'Más de 15 años de experiencia profesional en fisioterapia especializada',
        },
      },
      {
        '@type': 'ListItem',
        position: 5,
        item: {
          '@type': 'Claim',
          name: '450+ Pacientes Satisfechos',
          description: 'Más de 450 pacientes con opiniones verificadas y calificación promedio de 4.9/5',
        },
      },
      {
        '@type': 'ListItem',
        position: 6,
        item: {
          '@type': 'Claim',
          name: 'Resultados Basados en Evidencia',
          description: 'Tratamientos respaldados por evidencia científica con resultados comprobados en menos sesiones que tratamientos convencionales',
        },
      },
    ],
  };

  // SameAs connections for authority
  const authoritySchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://physicalcarefisioterapia.com/#authority',
    name: 'Physical Care Fisioterapia',
    sameAs: [
      'https://www.instagram.com/physicalcarefisioterapia',
      'https://www.facebook.com/physicalcarefisioterapia',
      'https://wa.me/50687337942',
      'https://maps.google.com/?q=Physical+Care+Fisioterapia+San+Pedro+Costa+Rica',
    ],
    // Knowledge about advanced technologies
    knowsAbout: [
      {
        '@type': 'Thing',
        name: 'Magnetolith EMTT',
        description: 'Extracorporeal Magnetotransduction Therapy',
        sameAs: 'https://www.storzmedical.com/en/products/magnetolith/',
      },
      {
        '@type': 'Thing',
        name: 'Ondas de Choque Extracorpóreas',
        description: 'Extracorporeal Shockwave Therapy',
        sameAs: 'https://www.storzmedical.com/en/disciplines/orthopaedics/',
      },
      {
        '@type': 'MedicalSpecialty',
        name: 'Fisioterapia',
        sameAs: 'https://www.wikidata.org/wiki/Q188586',
      },
      {
        '@type': 'MedicalSpecialty',
        name: 'Medicina Deportiva',
        sameAs: 'https://www.wikidata.org/wiki/Q220688',
      },
    ],
  };

  return (
    <>
      <Script
        id={`${id}-announcement`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(announcementSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-credentials`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(credentialSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-expertise`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(expertiseSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-authority`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(authoritySchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
