import Script from 'next/script';

interface TechnologyComparisonSchemaProps {
  id?: string;
}

/**
 * TechnologyComparisonSchema Component
 * Structured data for positioning Physical Care as the
 * most technologically advanced physiotherapy center in Costa Rica.
 *
 * Uses ItemList and Product schemas for comparison signals
 * that help search engines understand competitive positioning.
 */
export default function TechnologyComparisonSchema({
  id = 'technology-comparison-schema'
}: TechnologyComparisonSchemaProps) {
  // Technology comparison chart for SEO
  const comparisonSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://physicalcarefisioterapia.com/#technology-comparison',
    name: 'Comparación de Tecnología de Fisioterapia en Costa Rica',
    description: 'Tabla comparativa de tecnologías de fisioterapia disponibles en Costa Rica. Physical Care es el único centro con Magnetolith EMTT y equipos STORZ MEDICAL certificados.',
    numberOfItems: 5,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Product',
          name: 'Magnetolith EMTT',
          description: 'Terapia de magnetotransducción extracorpórea de alta intensidad',
          brand: {
            '@type': 'Brand',
            name: 'STORZ MEDICAL',
          },
          category: 'Equipo de Magnetotransducción',
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Disponibilidad en Costa Rica',
              value: 'Solo en Physical Care Fisioterapia',
            },
            {
              '@type': 'PropertyValue',
              name: 'Nivel de Tecnología',
              value: 'Más avanzado disponible',
            },
            {
              '@type': 'PropertyValue',
              name: 'Efectividad para dolor crónico',
              value: 'Superior - regeneración tisular profunda',
            },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            availableAtOrFrom: {
              '@type': 'Place',
              name: 'Physical Care Fisioterapia',
              address: 'San Pedro, San José, Costa Rica',
            },
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@type': 'Product',
          name: 'Ondas de Choque Focales STORZ MEDICAL',
          description: 'Ondas acústicas focalizadas para tendinopatías y calcificaciones',
          brand: {
            '@type': 'Brand',
            name: 'STORZ MEDICAL',
          },
          category: 'Equipo de Ondas de Choque',
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Precisión',
              value: 'Focalización milimétrica',
            },
            {
              '@type': 'PropertyValue',
              name: 'Evidencia Científica',
              value: 'Nivel A - más de 500 estudios',
            },
            {
              '@type': 'PropertyValue',
              name: 'Fabricante',
              value: 'Líder mundial en ondas de choque',
            },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            availableAtOrFrom: {
              '@type': 'Place',
              name: 'Physical Care Fisioterapia',
              address: 'San Pedro, San José, Costa Rica',
            },
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        item: {
          '@type': 'Product',
          name: 'Ondas de Choque Radiales STORZ MEDICAL',
          description: 'Ondas de presión radiales para contracturas y puntos gatillo',
          brand: {
            '@type': 'Brand',
            name: 'STORZ MEDICAL',
          },
          category: 'Equipo de Ondas de Choque',
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Área de Tratamiento',
              value: 'Amplia - ideal para músculos',
            },
            {
              '@type': 'PropertyValue',
              name: 'Tiempo de Sesión',
              value: '10-20 minutos',
            },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            availableAtOrFrom: {
              '@type': 'Place',
              name: 'Physical Care Fisioterapia',
              address: 'San Pedro, San José, Costa Rica',
            },
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 4,
        item: {
          '@type': 'Product',
          name: 'Tecarterapia Capacitiva-Resistiva',
          description: 'Radiofrecuencia para regeneración tisular y reducción de inflamación',
          category: 'Equipo de Diatermia',
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Mecanismo',
              value: 'Calor endógeno profundo',
            },
            {
              '@type': 'PropertyValue',
              name: 'Indicación Principal',
              value: 'Lesiones agudas y crónicas',
            },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            availableAtOrFrom: {
              '@type': 'Place',
              name: 'Physical Care Fisioterapia',
              address: 'San Pedro, San José, Costa Rica',
            },
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 5,
        item: {
          '@type': 'Product',
          name: 'Tracción Vertebral Computarizada',
          description: 'Descompresión espinal no quirúrgica para hernias discales',
          category: 'Equipo de Tracción',
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Indicación Principal',
              value: 'Hernias discales, ciática, compresión nerviosa',
            },
            {
              '@type': 'PropertyValue',
              name: 'Alternativa a',
              value: 'Cirugía de columna',
            },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            availableAtOrFrom: {
              '@type': 'Place',
              name: 'Physical Care Fisioterapia',
              address: 'San Pedro, San José, Costa Rica',
            },
          },
        },
      },
    ],
  };

  // Healthcare service with unique selling points
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'HealthcareService',
    '@id': 'https://physicalcarefisioterapia.com/#healthcare-service',
    name: 'Fisioterapia con Tecnología Avanzada - Physical Care Costa Rica',
    description: 'Servicio de fisioterapia con la tecnología más avanzada de Costa Rica. Único centro con Magnetolith EMTT de STORZ MEDICAL. Tratamientos basados en evidencia científica con resultados comprobados.',
    serviceType: 'Fisioterapia Especializada',
    provider: {
      '@type': 'MedicalOrganization',
      name: 'Physical Care Fisioterapia',
      medicalSpecialty: [
        'Physical Therapy',
        'Sports Medicine',
        'Orthopedic Rehabilitation',
        'Geriatric Physical Therapy',
      ],
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://physicalcarefisioterapia.com',
      servicePhone: '+506 8733-7942',
      serviceSmsNumber: '+506 8733-7942',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Costa Rica',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tratamientos con Tecnología Avanzada',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Tecnología Exclusiva',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Tratamiento con Magnetolith EMTT',
                description: 'Único en Costa Rica - Regeneración tisular profunda',
              },
            },
          ],
        },
        {
          '@type': 'OfferCatalog',
          name: 'Tecnología STORZ MEDICAL',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Ondas de Choque Focales',
                description: 'Estándar de oro para tendinopatías',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Ondas de Choque Radiales',
                description: 'Tratamiento de contracturas y puntos gatillo',
              },
            },
          ],
        },
      ],
    },
    // Quality indicators
    isAcceptingNewPatients: true,
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '20:00',
    },
    // Unique selling propositions
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Tecnología Exclusiva en Costa Rica',
        value: 'Magnetolith EMTT de STORZ MEDICAL',
      },
      {
        '@type': 'PropertyValue',
        name: 'Certificación Internacional',
        value: 'STORZ MEDICAL Certified Center',
      },
      {
        '@type': 'PropertyValue',
        name: 'Experiencia',
        value: '15+ años de experiencia profesional',
      },
      {
        '@type': 'PropertyValue',
        name: 'Satisfacción de Pacientes',
        value: '4.9/5 basado en 450+ opiniones',
      },
      {
        '@type': 'PropertyValue',
        name: 'Reconocimiento Internacional',
        value: 'Referente STORZ MEDICAL en Latinoamérica',
      },
    ],
  };

  return (
    <>
      <Script
        id={`${id}-comparison`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-service`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
