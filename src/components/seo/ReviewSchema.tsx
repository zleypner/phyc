import Script from 'next/script';

export interface ReviewItem {
  author: string;
  reviewBody: string;
  ratingValue: number;
  datePublished?: string;
  reviewAspect?: string;
}

interface ReviewSchemaProps {
  reviews: ReviewItem[];
  itemReviewed: {
    name: string;
    type: 'MedicalClinic' | 'LocalBusiness' | 'HealthAndBeautyBusiness' | 'Service';
    url?: string;
    image?: string;
  };
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
    bestRating?: number;
    worstRating?: number;
  };
  id?: string;
}

/**
 * ReviewSchema Component - GEO/E-E-A-T Optimized
 * Generates structured data for individual reviews and aggregate ratings to improve:
 * - Google Search Review Rich Results (stars in SERPs)
 * - Google Maps / Local Pack visibility
 * - Trust signals for E-E-A-T
 * - Knowledge Panel enhancement
 */
export default function ReviewSchema({
  reviews,
  itemReviewed,
  aggregateRating,
  id = 'review-schema',
}: ReviewSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': itemReviewed.type,
    name: itemReviewed.name,
    ...(itemReviewed.url && { url: itemReviewed.url }),
    ...(itemReviewed.image && { image: itemReviewed.image }),
    ...(aggregateRating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: aggregateRating.ratingValue,
        reviewCount: aggregateRating.reviewCount,
        bestRating: aggregateRating.bestRating || 5,
        worstRating: aggregateRating.worstRating || 1,
      },
    }),
    review: reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      reviewBody: review.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.ratingValue,
        bestRating: 5,
        worstRating: 1,
      },
      ...(review.datePublished && { datePublished: review.datePublished }),
      ...(review.reviewAspect && { reviewAspect: review.reviewAspect }),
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
