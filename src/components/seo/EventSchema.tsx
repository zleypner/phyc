import Script from 'next/script';

export interface EventSchemaProps {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: {
    name: string;
    address: string;
    city?: string;
    country?: string;
  };
  organizer?: {
    name: string;
    url?: string;
  };
  performer?: {
    name: string;
    jobTitle?: string;
    url?: string;
    image?: string;
  };
  eventType?:
    | 'Event'
    | 'BusinessEvent'
    | 'EducationEvent'
    | 'MedicalEvent'
    | 'SocialEvent'
    | 'ExhibitionEvent';
  eventAttendanceMode?: 'OfflineEventAttendanceMode' | 'OnlineEventAttendanceMode' | 'MixedEventAttendanceMode';
  eventStatus?: 'EventScheduled' | 'EventPostponed' | 'EventCancelled' | 'EventRescheduled';
  image?: string | string[];
  url?: string;
  offers?: {
    price?: number | string;
    priceCurrency?: string;
    availability?: 'InStock' | 'SoldOut' | 'PreOrder';
    url?: string;
  };
  keywords?: string[];
  id?: string;
}

/**
 * EventSchema Component - SEO/E-E-A-T Optimized
 * Generates structured data for events (conferences, workshops, presentations) to improve:
 * - Google Event Rich Results
 * - Google Search event listings
 * - E-E-A-T signals through speaking engagements
 * - Authority building for professionals
 */
export default function EventSchema({
  name,
  description,
  startDate,
  endDate,
  location,
  organizer,
  performer,
  eventType = 'EducationEvent',
  eventAttendanceMode = 'OfflineEventAttendanceMode',
  eventStatus = 'EventScheduled',
  image,
  url,
  offers,
  keywords,
  id = 'event-schema',
}: EventSchemaProps) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': eventType,
    name,
    description,
    startDate,
    ...(endDate && { endDate }),
    location: {
      '@type': 'Place',
      name: location.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.address,
        ...(location.city && { addressLocality: location.city }),
        ...(location.country && { addressCountry: location.country }),
      },
    },
    eventAttendanceMode: `https://schema.org/${eventAttendanceMode}`,
    eventStatus: `https://schema.org/${eventStatus}`,
    ...(organizer && {
      organizer: {
        '@type': 'Organization',
        name: organizer.name,
        ...(organizer.url && { url: organizer.url }),
      },
    }),
    ...(performer && {
      performer: {
        '@type': 'Person',
        name: performer.name,
        ...(performer.jobTitle && { jobTitle: performer.jobTitle }),
        ...(performer.url && { url: performer.url }),
        ...(performer.image && { image: performer.image }),
      },
    }),
    ...(image && {
      image: Array.isArray(image) ? image : [image],
    }),
    ...(url && { url }),
    ...(offers && {
      offers: {
        '@type': 'Offer',
        ...(offers.price !== undefined && { price: offers.price }),
        ...(offers.priceCurrency && { priceCurrency: offers.priceCurrency }),
        ...(offers.availability && {
          availability: `https://schema.org/${offers.availability}`,
        }),
        ...(offers.url && { url: offers.url }),
      },
    }),
    ...(keywords && { keywords: keywords.join(', ') }),
    inLanguage: 'es',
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
