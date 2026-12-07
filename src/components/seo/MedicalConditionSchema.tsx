import Script from 'next/script';

export interface MedicalCondition {
  id: string;
  name: string;
  alternateName?: string[];
  description: string;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  preventionTips: string[];
}

interface MedicalConditionSchemaProps {
  conditions: MedicalCondition[];
}

/**
 * MedicalConditionSchema Component - AEO/SEO Optimized
 * Generates structured data for medical conditions treated
 * Optimized for:
 * - Google Health Panels
 * - AI Answer Engines (ChatGPT, Perplexity, Gemini)
 * - Voice Search (Google Assistant, Siri)
 * - Medical knowledge graphs
 */
export default function MedicalConditionSchema({ conditions }: MedicalConditionSchemaProps) {
  // Main ItemList schema for all conditions
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Lesiones y Condiciones Tratadas en Physical Care',
    description: 'Lista completa de lesiones y condiciones médicas tratadas con fisioterapia especializada en Physical Care Costa Rica',
    numberOfItems: conditions.length,
    itemListElement: conditions.map((condition, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'MedicalCondition',
        '@id': `https://physicalcarefisioterapia.com/lesiones-y-condiciones#${condition.id}`,
        name: condition.name,
        alternateName: condition.alternateName,
        description: condition.description,
        url: `https://physicalcarefisioterapia.com/lesiones-y-condiciones#${condition.id}`,
        signOrSymptom: condition.symptoms.map(symptom => ({
          '@type': 'MedicalSignOrSymptom',
          name: symptom,
        })),
        possibleTreatment: condition.treatments.map(treatment => ({
          '@type': 'MedicalTherapy',
          name: treatment,
          provider: {
            '@type': 'MedicalClinic',
            name: 'Physical Care Fisioterapia',
            '@id': 'https://physicalcarefisioterapia.com/#clinic',
          },
        })),
        cause: condition.causes.map(cause => ({
          '@type': 'MedicalCause',
          name: cause,
        })),
        typicalAgeRange: condition.id.includes('adultos-mayores') || condition.id.includes('osteoporosis') || condition.id.includes('caidas')
          ? '60+'
          : '18-80',
      },
    })),
  };

  // Speakable schema for voice search optimization
  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://physicalcarefisioterapia.com/lesiones-y-condiciones',
    name: 'Lesiones y Condiciones Tratadas | Physical Care Fisioterapia',
    description: 'Guía completa de lesiones y condiciones tratadas con fisioterapia especializada en Costa Rica',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.condition-name', '.condition-description', '.condition-treatments'],
    },
    mainEntity: {
      '@type': 'MedicalClinic',
      '@id': 'https://physicalcarefisioterapia.com/#clinic',
      name: 'Physical Care Fisioterapia',
    },
  };

  // Medical Organization providing treatments
  const medicalOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': 'https://physicalcarefisioterapia.com/#clinic',
    name: 'Physical Care Fisioterapia',
    medicalSpecialty: [
      {
        '@type': 'MedicalSpecialty',
        name: 'Fisioterapia',
      },
      {
        '@type': 'MedicalSpecialty',
        name: 'Rehabilitación Deportiva',
      },
      {
        '@type': 'MedicalSpecialty',
        name: 'Fisioterapia Geriátrica',
      },
    ],
    availableService: conditions.flatMap(condition =>
      condition.treatments.map(treatment => ({
        '@type': 'MedicalProcedure',
        name: treatment,
        procedureType: 'TherapeuticProcedure',
        followup: 'Seguimiento personalizado según evolución del paciente',
        howPerformed: 'Procedimiento realizado por fisioterapeutas certificados',
        preparation: 'Evaluación inicial completa antes del tratamiento',
      }))
    ).filter((v, i, a) => a.findIndex(t => t.name === v.name) === i).slice(0, 15), // Unique treatments, max 15
    areaServed: {
      '@type': 'Country',
      name: 'Costa Rica',
    },
  };

  return (
    <>
      <Script
        id="medical-conditions-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="speakable-conditions-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="medical-org-treatments-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalOrgSchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
