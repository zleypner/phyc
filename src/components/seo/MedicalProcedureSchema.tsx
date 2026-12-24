import Script from 'next/script';

interface MedicalProcedure {
  name: string;
  alternateName?: string[];
  description: string;
  bodyLocation?: string[];
  howPerformed: string;
  preparation?: string;
  followUp?: string;
  procedureType: 'NoninvasiveProcedure' | 'PercutaneousProcedure';
  status: 'EventScheduled' | 'EventPostponed' | 'EventCancelled' | 'EventRescheduled';
  typicalDuration?: string;
  typicalSessions?: string;
  expectedResults?: string;
  usesDevice?: string[];
  indication?: string[];
  contraindication?: string[];
}

interface MedicalProcedureSchemaProps {
  procedures?: MedicalProcedure[];
  id?: string;
}

/**
 * MedicalProcedureSchema Component
 * Structured data for medical procedures and treatments
 * Optimized for AEO (voice search, AI assistants) with detailed
 * procedure information that answers common patient questions.
 */
export default function MedicalProcedureSchema({
  procedures,
  id = 'medical-procedure-schema'
}: MedicalProcedureSchemaProps) {
  const defaultProcedures: MedicalProcedure[] = [
    {
      name: 'Tratamiento con Magnetolith EMTT para Dolor Lumbar Crónico',
      alternateName: [
        'EMTT para dolor de espalda',
        'Magnetotransducción lumbar',
        'Terapia magnética para lumbago',
      ],
      description: 'Procedimiento no invasivo utilizando el sistema Magnetolith EMTT de STORZ MEDICAL para tratamiento del dolor lumbar crónico resistente. Utiliza campos electromagnéticos de alta intensidad para estimular la regeneración tisular profunda y reducir el dolor sin medicamentos ni cirugía.',
      bodyLocation: ['Columna lumbar', 'Región lumbosacra', 'Espalda baja'],
      howPerformed: 'El paciente se coloca en posición cómoda mientras el dispositivo Magnetolith aplica campos electromagnéticos de alta intensidad sobre la zona lumbar. No requiere preparación especial ni anestesia. Las sesiones duran 15-20 minutos.',
      preparation: 'No se requiere preparación especial. Se recomienda usar ropa cómoda. Informar si tiene marcapasos u otros implantes metálicos.',
      followUp: 'El paciente puede retomar sus actividades normales inmediatamente. Se recomienda evitar esfuerzos intensos el día del tratamiento. Resultados progresivos visibles desde la tercera sesión.',
      procedureType: 'NoninvasiveProcedure',
      status: 'EventScheduled',
      typicalDuration: '15-20 minutos por sesión',
      typicalSessions: '4-6 sesiones, 1-2 veces por semana',
      expectedResults: 'Reducción significativa del dolor crónico, mejora de la movilidad, regeneración tisular. Efectos duraderos.',
      usesDevice: ['Magnetolith EMTT', 'STORZ MEDICAL'],
      indication: [
        'Dolor lumbar crónico',
        'Lumbago resistente a tratamiento',
        'Degeneración discal',
        'Dolor referido a glúteos',
        'Debilidad muscular lumbar',
      ],
      contraindication: [
        'Marcapasos o desfibrilador',
        'Implantes metálicos en zona de tratamiento',
        'Embarazo',
        'Tumores malignos',
        'Infecciones activas',
      ],
    },
    {
      name: 'Ondas de Choque Focales para Fascitis Plantar',
      alternateName: [
        'Shockwave para espolón calcáneo',
        'FSWT fascitis plantar',
        'Ondas de choque para dolor de talón',
      ],
      description: 'Tratamiento con ondas de choque focales de STORZ MEDICAL para fascitis plantar y espolón calcáneo. Las ondas acústicas de alta energía estimulan la regeneración del tejido fascial, reducen la inflamación y alivian el dolor crónico del talón.',
      bodyLocation: ['Planta del pie', 'Talón', 'Fascia plantar'],
      howPerformed: 'Se aplica gel conductor en la zona del talón. El terapeuta utiliza el equipo de ondas de choque focales para aplicar pulsos de energía acústica directamente sobre el punto de dolor. Sesiones de 10-15 minutos.',
      preparation: 'No requiere preparación especial. No tomar antiinflamatorios 48 horas antes del tratamiento para optimizar la respuesta regenerativa.',
      followUp: 'Puede haber molestia leve 24-48 horas post-tratamiento. Evitar actividad deportiva intensa por 48-72 horas. Usar calzado cómodo.',
      procedureType: 'NoninvasiveProcedure',
      status: 'EventScheduled',
      typicalDuration: '10-15 minutos por sesión',
      typicalSessions: '3-5 sesiones con intervalos de 1 semana',
      expectedResults: 'Tasa de éxito superior al 85%. Alivio progresivo del dolor, mejora funcional significativa. Resultados duraderos a largo plazo.',
      usesDevice: ['Ondas de Choque Focales STORZ MEDICAL'],
      indication: [
        'Fascitis plantar crónica',
        'Espolón calcáneo',
        'Dolor de talón matutino',
        'Fascitis plantar resistente a tratamiento conservador',
      ],
      contraindication: [
        'Infección local',
        'Tumores en la zona',
        'Trastornos de coagulación',
        'Embarazo',
        'Polineuropatía severa',
      ],
    },
    {
      name: 'Ondas de Choque Focales para Tendinitis Calcificante del Hombro',
      alternateName: [
        'ESWT para calcificación de hombro',
        'Ondas de choque para tendinitis del manguito rotador',
        'Tratamiento no quirúrgico calcificación hombro',
      ],
      description: 'Tratamiento con ondas de choque focales para desintegrar depósitos de calcio en tendones del hombro y estimular la regeneración tisular. Alternativa efectiva a la cirugía para tendinitis calcificante.',
      bodyLocation: ['Hombro', 'Manguito rotador', 'Tendón supraespinoso'],
      howPerformed: 'Localización precisa de la calcificación mediante palpación o guía ecográfica. Aplicación de ondas de choque focales directamente sobre el depósito de calcio. Sesiones de 15-20 minutos.',
      preparation: 'No requiere preparación especial. Traer estudios de imagen si están disponibles (radiografía, ecografía, resonancia).',
      followUp: 'Reposo relativo del hombro 24-48 horas. Ejercicios de movilidad suave según indicación. Control ecográfico para verificar reducción de calcificación.',
      procedureType: 'NoninvasiveProcedure',
      status: 'EventScheduled',
      typicalDuration: '15-20 minutos por sesión',
      typicalSessions: '3-6 sesiones con intervalos de 1-2 semanas',
      expectedResults: 'Desintegración de calcificaciones, reducción del dolor, recuperación de movilidad. Evita cirugía en la mayoría de casos.',
      usesDevice: ['Ondas de Choque Focales STORZ MEDICAL'],
      indication: [
        'Tendinitis calcificante del hombro',
        'Calcificación del manguito rotador',
        'Dolor de hombro crónico con calcificación',
        'Tendinitis del supraespinoso',
      ],
      contraindication: [
        'Infección activa',
        'Tumores',
        'Trastornos de coagulación severos',
        'Embarazo',
      ],
    },
    {
      name: 'Tracción Vertebral para Hernia Discal Lumbar',
      alternateName: [
        'Descompresión espinal no quirúrgica',
        'Tracción lumbar computarizada',
        'Tratamiento hernia discal sin cirugía',
      ],
      description: 'Tratamiento de descompresión espinal utilizando camilla de tracción vertebral computarizada. Alivia la presión sobre discos intervertebrales y nervios, permitiendo la rehidratación discal y reducción de hernias sin cirugía.',
      bodyLocation: ['Columna lumbar', 'Discos L4-L5', 'Discos L5-S1'],
      howPerformed: 'El paciente se coloca en la camilla de tracción con cinturones de sujeción. El sistema computarizado aplica tracción gradual y controlada según el peso y condición del paciente. Sesiones de 20-30 minutos.',
      preparation: 'Usar ropa cómoda. No comer en exceso antes de la sesión. Informar cualquier cambio en síntomas.',
      followUp: 'Reposo relativo después de cada sesión. Evitar levantar objetos pesados. Programa de ejercicios específicos para estabilización lumbar.',
      procedureType: 'NoninvasiveProcedure',
      status: 'EventScheduled',
      typicalDuration: '20-30 minutos por sesión',
      typicalSessions: '10-15 sesiones, 2-3 veces por semana',
      expectedResults: 'Reducción del tamaño de la hernia, alivio del dolor ciático, mejora de la movilidad. Alternativa efectiva a cirugía en casos seleccionados.',
      usesDevice: ['Camilla de Tracción Vertebral Computarizada'],
      indication: [
        'Hernia discal lumbar',
        'Protrusión discal',
        'Ciática',
        'Dolor radicular',
        'Estenosis espinal leve',
        'Degeneración discal',
      ],
      contraindication: [
        'Fractura vertebral',
        'Tumor espinal',
        'Osteoporosis severa',
        'Espondilolisis',
        'Inestabilidad vertebral',
        'Embarazo',
      ],
    },
    {
      name: 'Ondas de Choque Radiales para Síndrome de Dolor Miofascial',
      alternateName: [
        'RSWT para puntos gatillo',
        'Ondas de choque para contracturas',
        'Tratamiento dolor muscular crónico',
      ],
      description: 'Aplicación de ondas de choque radiales para tratamiento de puntos gatillo miofasciales, contracturas musculares crónicas y síndrome de dolor miofascial. Desactiva puntos gatillo y mejora la circulación muscular.',
      bodyLocation: ['Musculatura cervical', 'Trapecio', 'Musculatura lumbar', 'Glúteos'],
      howPerformed: 'Identificación de puntos gatillo mediante palpación. Aplicación de ondas radiales sobre puntos específicos y áreas de contractura. Puede combinarse con terapia manual.',
      preparation: 'No requiere preparación especial. Informar medicamentos anticoagulantes.',
      followUp: 'Puede haber molestia muscular temporal. Hidratación adecuada. Ejercicios de estiramiento según indicación.',
      procedureType: 'NoninvasiveProcedure',
      status: 'EventScheduled',
      typicalDuration: '15-25 minutos por sesión',
      typicalSessions: '4-8 sesiones, 1-2 veces por semana',
      expectedResults: 'Desactivación de puntos gatillo, alivio de contracturas, mejora de la flexibilidad muscular, reducción del dolor referido.',
      usesDevice: ['Ondas de Choque Radiales STORZ MEDICAL'],
      indication: [
        'Síndrome de dolor miofascial',
        'Puntos gatillo activos',
        'Contracturas musculares crónicas',
        'Dolor cervical mecánico',
        'Dolor lumbar muscular',
        'Tensión muscular crónica',
      ],
      contraindication: [
        'Infección local',
        'Tumores',
        'Trastornos de coagulación',
        'Embarazo sobre zona tratada',
      ],
    },
  ];

  const procedureList = procedures || defaultProcedures;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://physicalcarefisioterapia.com/#medical-procedures',
    name: 'Procedimientos de Fisioterapia Avanzada - Physical Care Costa Rica',
    description: 'Tratamientos de fisioterapia con tecnología avanzada disponibles en Physical Care, el centro más moderno de Costa Rica. Incluye Magnetolith EMTT, ondas de choque focales/radiales, tracción vertebral.',
    numberOfItems: procedureList.length,
    itemListElement: procedureList.map((procedure, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'MedicalProcedure',
        '@id': `https://physicalcarefisioterapia.com/#procedure-${procedure.name.toLowerCase().replace(/\s+/g, '-').substring(0, 50)}`,
        name: procedure.name,
        alternateName: procedure.alternateName,
        description: procedure.description,
        procedureType: `https://schema.org/${procedure.procedureType}`,
        ...(procedure.bodyLocation && {
          bodyLocation: procedure.bodyLocation.map(location => ({
            '@type': 'AnatomicalStructure',
            name: location,
          })),
        }),
        howPerformed: procedure.howPerformed,
        ...(procedure.preparation && { preparation: procedure.preparation }),
        ...(procedure.followUp && { followup: procedure.followUp }),
        ...(procedure.indication && {
          indication: procedure.indication.map(ind => ({
            '@type': 'MedicalIndication',
            name: ind,
          })),
        }),
        ...(procedure.contraindication && {
          contraindication: procedure.contraindication.map(contra => ({
            '@type': 'MedicalContraindication',
            name: contra,
          })),
        }),
        ...(procedure.usesDevice && {
          usesDevice: procedure.usesDevice.map(device => ({
            '@type': 'MedicalDevice',
            name: device,
          })),
        }),
        additionalProperty: [
          ...(procedure.typicalDuration ? [{
            '@type': 'PropertyValue',
            name: 'Duración típica',
            value: procedure.typicalDuration,
          }] : []),
          ...(procedure.typicalSessions ? [{
            '@type': 'PropertyValue',
            name: 'Sesiones típicas',
            value: procedure.typicalSessions,
          }] : []),
          ...(procedure.expectedResults ? [{
            '@type': 'PropertyValue',
            name: 'Resultados esperados',
            value: procedure.expectedResults,
          }] : []),
        ],
        availableService: {
          '@type': 'MedicalTherapy',
          name: procedure.name,
          availableAt: {
            '@type': 'MedicalClinic',
            name: 'Physical Care Fisioterapia',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'San Pedro, San José',
              addressCountry: 'CR',
            },
            telephone: '+506 8733-7942',
          },
        },
      },
    })),
  };

  return (
    <Script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      strategy="afterInteractive"
    />
  );
}
