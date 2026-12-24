import Script from 'next/script';

export interface VideoSchemaProps {
  name: string;
  description: string;
  thumbnailUrl: string | string[];
  uploadDate: string;
  duration?: string; // ISO 8601 format: PT1M30S
  contentUrl?: string;
  embedUrl?: string;
  publisher?: {
    name: string;
    logo: string;
    url: string;
  };
  author?: {
    name: string;
    url?: string;
  };
  interactionStatistic?: {
    watchCount?: number;
    likeCount?: number;
    commentCount?: number;
  };
  keywords?: string[];
  transcript?: string;
  hasPart?: {
    name: string;
    startOffset: number;
    endOffset?: number;
    url?: string;
  }[];
  id?: string;
}

/**
 * VideoSchema Component - SEO/AEO Optimized
 * Generates structured data for video content to improve visibility in:
 * - Google Video Search
 * - Video Rich Results with key moments
 * - Google Discover
 * - YouTube suggestions (when embedded)
 * - AI Answer Engines citing video sources
 */
export default function VideoSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  contentUrl,
  embedUrl,
  publisher = {
    name: 'Physical Care Fisioterapia',
    logo: 'https://physicalcarefisioterapia.com/images/logo/logo-removedbg.webp',
    url: 'https://physicalcarefisioterapia.com',
  },
  author,
  interactionStatistic,
  keywords,
  transcript,
  hasPart,
  id = 'video-schema',
}: VideoSchemaProps) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: Array.isArray(thumbnailUrl) ? thumbnailUrl : [thumbnailUrl],
    uploadDate,
    ...(duration && { duration }),
    ...(contentUrl && { contentUrl }),
    ...(embedUrl && { embedUrl }),
    publisher: {
      '@type': 'Organization',
      name: publisher.name,
      url: publisher.url,
      logo: {
        '@type': 'ImageObject',
        url: publisher.logo,
      },
    },
    ...(author && {
      author: {
        '@type': 'Person',
        name: author.name,
        ...(author.url && { url: author.url }),
      },
    }),
    ...(interactionStatistic && {
      interactionStatistic: [
        ...(interactionStatistic.watchCount
          ? [
              {
                '@type': 'InteractionCounter',
                interactionType: { '@type': 'WatchAction' },
                userInteractionCount: interactionStatistic.watchCount,
              },
            ]
          : []),
        ...(interactionStatistic.likeCount
          ? [
              {
                '@type': 'InteractionCounter',
                interactionType: { '@type': 'LikeAction' },
                userInteractionCount: interactionStatistic.likeCount,
              },
            ]
          : []),
        ...(interactionStatistic.commentCount
          ? [
              {
                '@type': 'InteractionCounter',
                interactionType: { '@type': 'CommentAction' },
                userInteractionCount: interactionStatistic.commentCount,
              },
            ]
          : []),
      ],
    }),
    ...(keywords && { keywords: keywords.join(', ') }),
    ...(transcript && { transcript }),
    ...(hasPart && {
      hasPart: hasPart.map((part) => ({
        '@type': 'Clip',
        name: part.name,
        startOffset: part.startOffset,
        ...(part.endOffset && { endOffset: part.endOffset }),
        ...(part.url && { url: part.url }),
      })),
    }),
    // Additional SEO properties
    inLanguage: 'es',
    isFamilyFriendly: true,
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
