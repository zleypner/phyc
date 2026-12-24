import Script from 'next/script';

interface MedicalDevice {
  name: string;
  alternateName?: string[];
  description: string;
  manufacturer: string;
  model?: string;
  category: string;
  indication: string[];
  contraindication?: string[];
  procedure?: string;
  image?: string;
  isExclusiveInCostaRica?: boolean;
}

interface MedicalDeviceSchemaProps {
  devices?: MedicalDevice[];
  id?: string;
}

/**
 * MedicalDeviceSchema Component - Technology Differentiator SEO
 * Optimized for positioning Physical Care as the most technologically
 * advanced physiotherapy center in Costa Rica.
 *
 * Key features:
 * - MedicalDevice schema for STORZ MEDICAL equipment
 * - Exclusive technology claims for Costa Rica
 * - Scientific credibility signals
 * - AEO optimization for technology queries
 */
export default function MedicalDeviceSchema({
  devices,
  id = 'medical-device-schema'
}: MedicalDeviceSchemaProps) {
  const defaultDevices: MedicalDevice[] = [
    {
      name: 'Magnetolith EMTT',
      alternateName: [
        'EMTT Magnetolith',
        'Extracorporeal Magnetotransduction Therapy',
        'Terapia de Magnetotransducción',
        'EMTT STORZ MEDICAL',
      ],
      description: 'Sistema de magnetotransducción extracorpórea de alta intensidad (EMTT) de STORZ MEDICAL. Tecnología de vanguardia para regeneración tisular profunda, tratamiento del dolor crónico y aceleración de la recuperación. Physical Care es el único centro en Costa Rica con esta tecnología.',
      manufacturer: 'STORZ MEDICAL AG',
      model: 'Magnetolith',
      category: 'Dispositivo de Magnetotransducción',
      indication: [
        'Dolor lumbar crónico',
        'Tendinopatías crónicas',
        'Debilidad muscular',
        'Regeneración tisular',
        'Dolor musculoesquelético',
        'Lesiones deportivas',
        'Fascitis plantar resistente',
        'Epicondilitis crónica',
      ],
      contraindication: [
        'Marcapasos',
        'Implantes metálicos en zona de tratamiento',
        'Embarazo',
        'Tumores malignos',
      ],
      procedure: 'Sesiones de 15-20 minutos, 1-2 veces por semana, típicamente 4-6 sesiones para resultados óptimos',
      image: 'https://physicalcarefisioterapia.com/images/technology/magnetolin.webp',
      isExclusiveInCostaRica: true,
    },
    {
      name: 'Ondas de Choque Focales STORZ MEDICAL',
      alternateName: [
        'Focused Shockwave Therapy',
        'FSWT',
        'Ondas de Choque Focalizadas',
        'Terapia de Ondas de Choque Extracorpóreas Focales',
      ],
      description: 'Sistema de ondas de choque focales de STORZ MEDICAL, líder mundial en esta tecnología. Ondas acústicas de alta energía focalizadas con precisión milimétrica para tratamiento de tendinopatías, calcificaciones y dolor crónico con evidencia científica de nivel A.',
      manufacturer: 'STORZ MEDICAL AG',
      category: 'Dispositivo de Ondas de Choque',
      indication: [
        'Fascitis plantar con espolón calcáneo',
        'Tendinitis calcificante del hombro',
        'Epicondilitis lateral (codo de tenista)',
        'Epicondilitis medial (codo de golfista)',
        'Tendinopatía rotuliana',
        'Tendinopatía de Aquiles',
        'Síndrome de dolor trocantérico',
        'Pseudoartrosis',
      ],
      procedure: 'Sesiones de 10-15 minutos, típicamente 3-5 sesiones con intervalos de 1 semana',
      image: 'https://physicalcarefisioterapia.com/images/technology/ondas_choque_focales1.webp',
      isExclusiveInCostaRica: false,
    },
    {
      name: 'Ondas de Choque Radiales STORZ MEDICAL',
      alternateName: [
        'Radial Shockwave Therapy',
        'RSWT',
        'Ondas de Choque Radiales',
        'Terapia de Ondas de Presión Radiales',
      ],
      description: 'Sistema de ondas de choque radiales de STORZ MEDICAL para tratamiento de áreas amplias. Ideal para contracturas musculares, puntos gatillo miofasciales y dolor difuso con excelente relación costo-beneficio.',
      manufacturer: 'STORZ MEDICAL AG',
      category: 'Dispositivo de Ondas de Choque',
      indication: [
        'Contracturas musculares',
        'Puntos gatillo miofasciales',
        'Síndrome de dolor miofascial',
        'Fascitis plantar (fase inicial)',
        'Tendinopatías superficiales',
        'Dolor muscular crónico',
        'Espasmos musculares',
      ],
      procedure: 'Sesiones de 10-20 minutos según área a tratar, típicamente 4-6 sesiones',
      image: 'https://physicalcarefisioterapia.com/images/technology/ondas_choque_focales2.webp',
      isExclusiveInCostaRica: false,
    },
    {
      name: 'Camilla de Tracción Vertebral Computarizada',
      alternateName: [
        'Spinal Decompression Table',
        'Mesa de Descompresión Espinal',
        'Tracción Cervical y Lumbar',
      ],
      description: 'Sistema de tracción vertebral computarizada para descompresión espinal no quirúrgica. Tratamiento efectivo para hernias discales, ciática, compresión nerviosa y dolor radicular sin necesidad de cirugía.',
      manufacturer: 'Medical Equipment Manufacturer',
      category: 'Dispositivo de Tracción Vertebral',
      indication: [
        'Hernia discal cervical',
        'Hernia discal lumbar',
        'Protrusión discal',
        'Ciática',
        'Dolor radicular',
        'Estenosis espinal leve',
        'Compresión nerviosa',
        'Dolor de espalda crónico',
      ],
      procedure: 'Sesiones de 20-30 minutos, 2-3 veces por semana, típicamente 10-15 sesiones',
      image: 'https://physicalcarefisioterapia.com/images/technology/camilla.webp',
      isExclusiveInCostaRica: false,
    },
    {
      name: 'Tecarterapia - Radiofrecuencia Capacitiva y Resistiva',
      alternateName: [
        'TECAR Therapy',
        'Transferencia Eléctrica Capacitiva Resistiva',
        'Diatermia por Radiofrecuencia',
        'Tecarterapia Capacitiva Resistiva',
      ],
      description: 'Sistema de tecarterapia con tecnología de radiofrecuencia capacitiva y resistiva para acelerar la recuperación tisular. Genera calor endógeno profundo que estimula la regeneración celular y reduce el tiempo de recuperación.',
      manufacturer: 'Medical Equipment Manufacturer',
      category: 'Dispositivo de Diatermia',
      indication: [
        'Lesiones musculares agudas y crónicas',
        'Tendinopatías',
        'Esguinces y distensiones',
        'Dolor post-quirúrgico',
        'Edema y inflamación',
        'Contracturas musculares',
        'Recuperación deportiva acelerada',
        'Fibrosis y adherencias',
      ],
      procedure: 'Sesiones de 20-30 minutos, puede combinarse con otras técnicas',
      isExclusiveInCostaRica: false,
    },
  ];

  const deviceList = devices || defaultDevices;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://physicalcarefisioterapia.com/#medical-devices',
    name: 'Tecnología Avanzada de Fisioterapia - Physical Care Costa Rica',
    description: 'Equipos de fisioterapia más avanzados de Costa Rica. Únicos con Magnetolith EMTT de STORZ MEDICAL. Ondas de choque focales y radiales, tecarterapia y tracción vertebral computarizada.',
    numberOfItems: deviceList.length,
    itemListElement: deviceList.map((device, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'MedicalDevice',
        '@id': `https://physicalcarefisioterapia.com/#device-${device.name.toLowerCase().replace(/\s+/g, '-')}`,
        name: device.name,
        alternateName: device.alternateName,
        description: device.description,
        manufacturer: {
          '@type': 'Organization',
          name: device.manufacturer,
          ...(device.manufacturer === 'STORZ MEDICAL AG' && {
            url: 'https://www.storzmedical.com',
            description: 'STORZ MEDICAL es líder mundial en desarrollo y fabricación de equipos de ondas de choque y tecnologías de mecanotransducción para medicina.',
            foundingDate: '1987',
            areaServed: 'Worldwide',
          }),
        },
        ...(device.model && { model: device.model }),
        category: device.category,
        relevantSpecialty: {
          '@type': 'MedicalSpecialty',
          name: 'Physical Therapy',
        },
        indication: device.indication.map(ind => ({
          '@type': 'MedicalIndication',
          name: ind,
        })),
        ...(device.contraindication && {
          contraindication: device.contraindication.map(contra => ({
            '@type': 'MedicalContraindication',
            name: contra,
          })),
        }),
        ...(device.procedure && { procedure: device.procedure }),
        ...(device.image && { image: device.image }),
        ...(device.isExclusiveInCostaRica && {
          additionalProperty: {
            '@type': 'PropertyValue',
            name: 'Exclusividad en Costa Rica',
            value: 'Physical Care es el único centro en Costa Rica con esta tecnología',
          },
        }),
        availableAtOrFrom: {
          '@type': 'Place',
          name: 'Physical Care Fisioterapia',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'San Pedro de Montes de Oca',
            addressLocality: 'San José',
            addressCountry: 'CR',
          },
        },
        isRelatedTo: {
          '@type': 'MedicalTherapy',
          name: 'Fisioterapia Avanzada',
          medicineSystem: 'Evidence-based Medicine',
        },
      },
    })),
  };

  // Additional Organization schema for STORZ MEDICAL partnership
  const partnershipSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://physicalcarefisioterapia.com/#storz-partnership',
    name: 'Physical Care Fisioterapia',
    description: 'Centro de fisioterapia oficial con tecnología STORZ MEDICAL en Costa Rica',
    memberOf: {
      '@type': 'Organization',
      name: 'Red de Referentes STORZ MEDICAL Latinoamérica',
      description: 'Red exclusiva de centros de fisioterapia certificados por STORZ MEDICAL en Latinoamérica',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Certificación',
        name: 'Certificación STORZ MEDICAL en Ondas de Choque',
        recognizedBy: {
          '@type': 'Organization',
          name: 'STORZ MEDICAL AG',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Certificación',
        name: 'Certificación STORZ MEDICAL en Magnetolith EMTT',
        recognizedBy: {
          '@type': 'Organization',
          name: 'STORZ MEDICAL AG',
        },
      },
    ],
    knowsAbout: [
      'Magnetotransducción EMTT',
      'Ondas de Choque Focales',
      'Ondas de Choque Radiales',
      'Mecanotransducción',
      'Fisioterapia Regenerativa',
      'Tecnología STORZ MEDICAL',
    ],
  };

  return (
    <>
      <Script
        id={`${id}-devices`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`${id}-partnership`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnershipSchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
