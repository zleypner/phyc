import Script from 'next/script';

export interface SpeakableSchemaProps {
  /**
   * URL of the page containing speakable content
   */
  url: string;
  /**
   * Name/title of the page
   */
  name: string;
  /**
   * Description of the page content
   */
  description?: string;
  /**
   * CSS selectors for speakable content (e.g., ['h1', '.summary', '#main-content'])
   */
  cssSelector?: string[];
  /**
   * XPath selectors for speakable content
   */
  xpath?: string[];
  /**
   * Type of content (WebPage, Article, FAQPage, etc.)
   */
  contentType?: 'WebPage' | 'Article' | 'FAQPage' | 'MedicalWebPage' | 'BlogPosting';
  /**
   * Date when the content was published
   */
  datePublished?: string;
  /**
   * Date when the content was last modified
   */
  dateModified?: string;
  /**
   * Publisher information
   */
  publisher?: {
    name: string;
    logo?: string;
    url?: string;
  };
  /**
   * Unique ID for the script tag
   */
  id?: string;
}

/**
 * SpeakableSchema Component - AEO (Answer Engine Optimization)
 *
 * Generates structured data for voice search optimization, enabling:
 * - Google Assistant to read specific content
 * - Siri and Alexa to identify relevant portions
 * - AI assistants to cite and quote content accurately
 * - Better visibility in voice search results
 *
 * Best practices:
 * - Use CSS selectors that target concise, informative content
 * - Include headlines (h1, h2) and summary paragraphs
 * - Avoid selecting entire articles; focus on key sections
 * - Speakable content should be ~2-3 sentences per selection
 */
export default function SpeakableSchema({
  url,
  name,
  description,
  cssSelector = ['h1', 'h2', '.summary', '.intro'],
  xpath,
  contentType = 'WebPage',
  datePublished,
  dateModified,
  publisher = {
    name: 'Physical Care Fisioterapia',
    logo: 'https://physicalcarefisioterapia.com/images/logo/logo-removedbg.webp',
    url: 'https://physicalcarefisioterapia.com',
  },
  id = 'speakable-schema',
}: SpeakableSchemaProps) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': contentType,
    name,
    url,
    ...(description && { description }),
    speakable: {
      '@type': 'SpeakableSpecification',
      ...(cssSelector && cssSelector.length > 0 && { cssSelector }),
      ...(xpath && xpath.length > 0 && { xpath }),
    },
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
    publisher: {
      '@type': 'Organization',
      name: publisher.name,
      ...(publisher.url && { url: publisher.url }),
      ...(publisher.logo && {
        logo: {
          '@type': 'ImageObject',
          url: publisher.logo,
        },
      }),
    },
    inLanguage: 'es-CR',
    isAccessibleForFree: true,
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
