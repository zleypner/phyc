import Script from 'next/script';

interface ServiceOffer {
  name: string;
  description: string;
  category: string;
  includesServices: string[];
  price?: {
    value: number;
    currency: 'CRC' | 'USD';
    validFrom?: string;
    validThrough?: string;
  };
  duration?: string;
  sessions?: number;
  highlight?: string;
  usesEquipment?: string[];
}

interface ServiceOfferSchemaProps {
  offers?: ServiceOffer[];
  id?: string;
}

/**
 * ServiceOfferSchema Component
 * Structured data for service offerings and packages
 * Optimized for local SEO and conversion
 */
export default function ServiceOfferSchema({
  offers,
  id = 'service-offer-schema'
}: ServiceOfferSchemaProps) {
  const defaultOffers: ServiceOffer[] = [
    {
      name: 'Evaluación Inicial de Fisioterapia',
      description: 'Evaluación completa con diagnóstico fisioterapéutico, análisis biomecánico y plan de tratamiento personalizado. Incluye historial clínico detallado, pruebas funcionales y recomendaciones de tratamiento con tecnología avanzada.',
      category: 'Evaluación',
      includesServices: [
        'Historial clínico completo',
        'Evaluación postural',
        'Análisis biomecánico',
        'Pruebas funcionales específicas',
        'Diagnóstico fisioterapéutico',
        'Plan de tratamiento personalizado',
        'Recomendación de tecnología apropiada',
      ],
      duration: '45-60 minutos',
      highlight: 'Primera consulta con análisis completo',
    },
    {
      name: 'Paquete Magnetolith EMTT - Dolor Crónico',
      description: 'Tratamiento completo con tecnología Magnetolith EMTT de STORZ MEDICAL para dolor crónico resistente. Incluye evaluación, sesiones de EMTT y seguimiento. Único disponible en Costa Rica.',
      category: 'Tecnología Exclusiva',
      includesServices: [
        'Evaluación inicial especializada',
        '6 sesiones de Magnetolith EMTT',
        'Programa de ejercicios personalizado',
        'Seguimiento y reevaluación',
        'Informe de evolución',
      ],
      sessions: 6,
      duration: '15-20 minutos por sesión',
      highlight: 'ÚNICO en Costa Rica - Tecnología STORZ MEDICAL',
      usesEquipment: ['Magnetolith EMTT STORZ MEDICAL'],
    },
    {
      name: 'Paquete Ondas de Choque - Tendinopatías',
      description: 'Protocolo completo de ondas de choque focales para tratamiento de tendinopatías crónicas como fascitis plantar, tendinitis de Aquiles, epicondilitis y tendinitis calcificante. Equipos STORZ MEDICAL.',
      category: 'Ondas de Choque',
      includesServices: [
        'Evaluación específica de tendinopatía',
        '5 sesiones de ondas de choque focales',
        'Ejercicios excéntricos guiados',
        'Control de evolución',
        'Recomendaciones de prevención',
      ],
      sessions: 5,
      duration: '10-15 minutos por sesión',
      highlight: 'Tasa de éxito >85% - Equipos STORZ MEDICAL',
      usesEquipment: ['Ondas de Choque Focales STORZ MEDICAL'],
    },
    {
      name: 'Paquete Descompresión Espinal - Hernia Discal',
      description: 'Tratamiento integral no quirúrgico para hernia discal lumbar y cervical. Incluye tracción vertebral computarizada, terapia manual y programa de estabilización.',
      category: 'Columna Vertebral',
      includesServices: [
        'Evaluación espinal completa',
        '12 sesiones de tracción vertebral',
        'Terapia manual especializada',
        'Programa de estabilización core',
        'Educación postural',
        'Seguimiento a 3 meses',
      ],
      sessions: 12,
      duration: '45-60 minutos (combinado)',
      highlight: 'Alternativa no quirúrgica con alta tasa de éxito',
      usesEquipment: ['Camilla de Tracción Vertebral Computarizada'],
    },
    {
      name: 'Paquete Rehabilitación Deportiva Premium',
      description: 'Programa integral de rehabilitación para atletas y deportistas utilizando tecnología avanzada. Incluye Magnetolith EMTT, ondas de choque y tecarterapia según necesidad.',
      category: 'Deportivo',
      includesServices: [
        'Evaluación funcional deportiva',
        '8 sesiones de tecnología combinada',
        'Tecarterapia para recuperación acelerada',
        'Programa de readaptación deportiva',
        'Prevención de recidivas',
        'Comunicación con cuerpo técnico',
      ],
      sessions: 8,
      duration: '45-60 minutos por sesión',
      highlight: 'Tecnología de élite para atletas',
      usesEquipment: [
        'Magnetolith EMTT',
        'Ondas de Choque STORZ MEDICAL',
        'Tecarterapia',
      ],
    },
    {
      name: 'Paquete Adulto Mayor - Movilidad y Equilibrio',
      description: 'Programa especializado de fisioterapia geriátrica enfocado en prevención de caídas, mejora del equilibrio, fortalecimiento y mantenimiento de la independencia funcional.',
      category: 'Geriátrico',
      includesServices: [
        'Evaluación geriátrica integral',
        '10 sesiones de fisioterapia especializada',
        'Programa de ejercicios en casa',
        'Evaluación del entorno domiciliario',
        'Educación a familiares',
        'Seguimiento telefónico',
      ],
      sessions: 10,
      duration: '45 minutos por sesión',
      highlight: 'Atención especializada y personalizada',
    },
  ];

  const offerList = offers || defaultOffers;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://physicalcarefisioterapia.com/#service-offers',
    name: 'Servicios y Paquetes de Fisioterapia - Physical Care Costa Rica',
    description: 'Paquetes de tratamiento con tecnología avanzada en Physical Care, el centro de fisioterapia más moderno de Costa Rica. Incluye Magnetolith EMTT exclusivo, ondas de choque STORZ MEDICAL y más.',
    numberOfItems: offerList.length,
    itemListElement: offerList.map((offer, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Offer',
        '@id': `https://physicalcarefisioterapia.com/#offer-${offer.name.toLowerCase().replace(/\s+/g, '-').substring(0, 40)}`,
        name: offer.name,
        description: offer.description,
        category: offer.category,
        ...(offer.price && {
          price: offer.price.value,
          priceCurrency: offer.price.currency,
          ...(offer.price.validFrom && { validFrom: offer.price.validFrom }),
          ...(offer.price.validThrough && { priceValidUntil: offer.price.validThrough }),
        }),
        availability: 'https://schema.org/InStock',
        itemOffered: {
          '@type': 'Service',
          name: offer.name,
          description: offer.description,
          serviceType: 'Fisioterapia Especializada',
          provider: {
            '@type': 'MedicalOrganization',
            name: 'Physical Care Fisioterapia',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'San Pedro, San José',
              addressCountry: 'CR',
            },
            telephone: '+506 8733-7942',
          },
          areaServed: {
            '@type': 'Country',
            name: 'Costa Rica',
          },
          ...(offer.usesEquipment && {
            isRelatedTo: offer.usesEquipment.map(equip => ({
              '@type': 'MedicalDevice',
              name: equip,
            })),
          }),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Incluido en ${offer.name}`,
            itemListElement: offer.includesServices.map(service => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: service,
              },
            })),
          },
        },
        additionalProperty: [
          ...(offer.duration ? [{
            '@type': 'PropertyValue',
            name: 'Duración',
            value: offer.duration,
          }] : []),
          ...(offer.sessions ? [{
            '@type': 'PropertyValue',
            name: 'Número de sesiones',
            value: offer.sessions.toString(),
          }] : []),
          ...(offer.highlight ? [{
            '@type': 'PropertyValue',
            name: 'Destacado',
            value: offer.highlight,
          }] : []),
        ],
        seller: {
          '@type': 'MedicalOrganization',
          name: 'Physical Care Fisioterapia',
          url: 'https://physicalcarefisioterapia.com',
          telephone: '+506 8733-7942',
        },
      },
    })),
  };

  // Aggregate offer for SEO
  const aggregateSchema = {
    '@context': 'https://schema.org',
    '@type': 'AggregateOffer',
    '@id': 'https://physicalcarefisioterapia.com/#aggregate-offer',
    name: 'Servicios de Fisioterapia Avanzada - Physical Care Costa Rica',
    description: 'Paquetes de tratamiento con la tecnología más avanzada de Costa Rica. Únicos con Magnetolith EMTT de STORZ MEDICAL.',
    offerCount: offerList.length,
    lowPrice: 'Consultar',
    highPrice: 'Consultar',
    priceCurrency: 'CRC',
    offers: offerList.map(offer => ({
      '@type': 'Offer',
      name: offer.name,
      description: offer.description,
    })),
    seller: {
      '@type': 'MedicalOrganization',
      name: 'Physical Care Fisioterapia',
      url: 'https://physicalcarefisioterapia.com',
      telephone: '+506 8733-7942',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'San Pedro de Montes de Oca',
        addressLocality: 'San José',
        addressCountry: 'CR',
      },
    },
  };

  return (
    <>
      <Script
        id={`${id}-list`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-aggregate`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateSchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
