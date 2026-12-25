import { MetadataRoute } from 'next';

/**
 * Enhanced Sitemap with images for better SEO indexing
 * Includes all pages, blog articles, and service sections
 * Images help Google understand page content for image search
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://physicalcarefisioterapia.com';
  const lastModified = new Date();

  return [
    // Homepage - highest priority
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${baseUrl}/og-image.jpg`],
    },
    // Services page - high priority for conversions
    {
      url: `${baseUrl}/servicios-especializados`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [`${baseUrl}/og-image.jpg`],
    },
    // Technology page - HIGH PRIORITY (key differentiator)
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1, // Maximum priority - unique technology positioning
      images: [
        `${baseUrl}/images/technology/magnetolin.webp`,
        `${baseUrl}/images/technology/ondas_choque_focales1.webp`,
        `${baseUrl}/images/technology/ondas_choque_focales2.webp`,
        `${baseUrl}/images/technology/camilla.webp`,
      ],
    },
    // Technology anchors - for specific technology indexing
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion#magnetolith-emtt`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.95,
      images: [`${baseUrl}/images/technology/magnetolin.webp`],
    },
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion#ondas-de-choque-focales`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${baseUrl}/images/technology/ondas_choque_focales1.webp`],
    },
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion#ondas-de-choque-radiales`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion#tecarterapia`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tecnologia-de-rehabilitacion#traccion-vertebral`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [`${baseUrl}/images/technology/camilla.webp`],
    },
    // Store/Shop page
    {
      url: `${baseUrl}/tienda`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Contact page - important for local SEO
    {
      url: `${baseUrl}/contacto`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    // Testimonials - social proof
    {
      url: `${baseUrl}/testimonios`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Blog index
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Personal brand page - E-E-A-T
    {
      url: `${baseUrl}/enmanuel-li`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        `${baseUrl}/images/emma-personalbrand/collombia/emma-colombia-1.webp`,
        `${baseUrl}/images/emma-personalbrand/collombia/emma-colombia-2.webp`,
      ],
    },
    // Injuries and conditions page - HIGH priority for SEO/AEO
    {
      url: `${baseUrl}/lesiones-y-condiciones`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [`${baseUrl}/og-image.jpg`],
    },
    // Condition anchors - for comprehensive medical condition indexing
    {
      url: `${baseUrl}/lesiones-y-condiciones#fascitis-plantar`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#tendinitis-aquiles`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#dolor-lumbar`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#hernia-discal`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#ciatica`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#epicondilitis`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#artritis`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#caidas-adultos-mayores`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/lesiones-y-condiciones#rehabilitacion-post-cirugia-rodilla`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Blog articles
    {
      url: `${baseUrl}/blog/enmanuel-li-ondas-de-choque-chile`,
      lastModified: new Date('2026-12-24'),
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/emma-personalbrand/chile/chile-1.webp`,
        `${baseUrl}/images/emma-personalbrand/chile/chile-2.webp`,
      ],
    },
    {
      url: `${baseUrl}/blog/physical-care-argentina-capacitacion-instituciones-deportivas`,
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        `${baseUrl}/images/emma-personalbrand/argentina/1.jpeg`,
        `${baseUrl}/images/emma-personalbrand/argentina/2.jpeg`,
        `${baseUrl}/images/emma-personalbrand/argentina/3.jpeg`,
      ],
    },
    {
      url: `${baseUrl}/blog/mas-alla-del-dolor-fisioterapia-costa-rica`,
      lastModified: new Date('2026-10-14'),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [
        `${baseUrl}/images/emma-personalbrand/collombia/emma-colombia-1.webp`,
        `${baseUrl}/images/emma-personalbrand/collombia/emma-colombia-2.webp`,
        `${baseUrl}/images/emma-personalbrand/collombia/emma-colombia-3.webp`,
      ],
    },
    // Service section anchors - for comprehensive indexing
    {
      url: `${baseUrl}/servicios-especializados#adulto-mayor`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/servicios-especializados#ondas-de-choque`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/servicios-especializados#rehabilitacion-deportiva`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/servicios-especializados#terapia-manual`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/servicios-especializados#tecarterapia`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    // Homepage sections
    {
      url: `${baseUrl}/#servicios`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/#especialistas`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${baseUrl}/#faq`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
