import Script from 'next/script';

export interface ArticleSchemaProps {
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  author: {
    name: string;
    url?: string;
    jobTitle?: string;
    image?: string;
  };
  publisher?: {
    name: string;
    logo: string;
    url: string;
  };
  image?: string | string[];
  url: string;
  keywords?: string[];
  articleSection?: string;
  wordCount?: number;
  speakable?: {
    cssSelector?: string[];
    xpath?: string[];
  };
  mainEntityOfPage?: string;
  id?: string;
}

/**
 * ArticleSchema Component - SEO/AEO Optimized
 * Generates structured data for blog articles and news content to improve visibility in:
 * - Google Search Article Rich Results
 * - Google News
 * - Google Discover
 * - AI Answer Engines (ChatGPT, Perplexity, Gemini)
 * - Voice Search with Speakable
 */
export default function ArticleSchema({
  headline,
  description,
  datePublished,
  dateModified,
  author,
  publisher = {
    name: 'Physical Care Fisioterapia',
    logo: 'https://physicalcarefisioterapia.com/images/logo/logo-removedbg.webp',
    url: 'https://physicalcarefisioterapia.com',
  },
  image,
  url,
  keywords,
  articleSection,
  wordCount,
  speakable,
  mainEntityOfPage,
  id = 'article-schema',
}: ArticleSchemaProps) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    url,
    mainEntityOfPage: mainEntityOfPage || url,
    author: {
      '@type': 'Person',
      name: author.name,
      ...(author.url && { url: author.url }),
      ...(author.jobTitle && { jobTitle: author.jobTitle }),
      ...(author.image && { image: author.image }),
    },
    publisher: {
      '@type': 'Organization',
      name: publisher.name,
      url: publisher.url,
      logo: {
        '@type': 'ImageObject',
        url: publisher.logo,
      },
    },
    ...(image && {
      image: Array.isArray(image) ? image : [image],
    }),
    ...(keywords && { keywords: keywords.join(', ') }),
    ...(articleSection && { articleSection }),
    ...(wordCount && { wordCount }),
    ...(speakable && {
      speakable: {
        '@type': 'SpeakableSpecification',
        ...(speakable.cssSelector && { cssSelector: speakable.cssSelector }),
        ...(speakable.xpath && { xpath: speakable.xpath }),
      },
    }),
    // E-E-A-T signals
    isAccessibleForFree: true,
    inLanguage: 'es-CR',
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
