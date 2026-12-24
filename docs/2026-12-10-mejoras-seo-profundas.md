# Mejoras SEO Profundas - Physical Care Fisioterapia

**Fecha:** 10 de diciembre de 2026
**Proyecto:** Physical Care Fisioterapia
**URL:** https://physicalcarefisioterapia.com

---

## Resumen Ejecutivo

Se implementaron mejoras profundas de SEO, GEO y AEO enfocadas en:

- **Nuevos componentes Schema.org reutilizables** para diferentes tipos de contenido
- **Optimización AEO (Answer Engine Optimization)** para voice search e IAs
- **Mejora de E-E-A-T** (Experience, Expertise, Authoritativeness, Trustworthiness)
- **Schemas avanzados** para artículos, eventos, reviews y videos

---

## 1. Nuevos Componentes SEO Creados

Se crearon 5 nuevos componentes Schema.org en `/src/components/seo/`:

### 1.1 ArticleSchema.tsx

**Propósito:** Generar datos estructurados para artículos de blog y contenido editorial.

**Características:**
- Headline, description, fechas de publicación/modificación
- Autor con credenciales completas (name, url, jobTitle, image)
- Publisher con logo de la organización
- Múltiples imágenes para rich results
- Keywords y wordCount para relevancia
- **Speakable specification** para voice search
- Sección del artículo (articleSection)
- Accesibilidad (isAccessibleForFree)
- Idioma (inLanguage: es-CR)

**Beneficios AEO:**
- Google News eligibility
- Google Discover visibility
- Featured snippets para artículos
- Voice search con contenido speakable
- Citabilidad por ChatGPT, Perplexity, Gemini

**Uso:**
```tsx
import { ArticleSchema } from '@/components/seo';

<ArticleSchema
  headline="Título del artículo"
  description="Descripción..."
  datePublished="2026-12-10"
  author={{
    name: "Autor",
    url: "https://...",
    jobTitle: "Cargo"
  }}
  url="https://..."
  speakable={{ cssSelector: ['h1', 'h2', '.intro'] }}
/>
```

---

### 1.2 ReviewSchema.tsx

**Propósito:** Generar datos estructurados para testimonios y reviews de pacientes.

**Características:**
- Reviews individuales con autor, rating, fecha
- Aggregate rating (promedio, conteo, mejor/peor)
- Item reviewed (MedicalClinic, LocalBusiness, Service)
- Review aspect (qué se evalúa)
- Imagen y URL del negocio

**Beneficios GEO/E-E-A-T:**
- Review stars en SERPs (rich results)
- Google Maps / Local Pack visibility
- Trust signals para Knowledge Panel
- Credibilidad para E-E-A-T

**Uso:**
```tsx
import { ReviewSchema } from '@/components/seo';

<ReviewSchema
  reviews={[
    {
      author: "Nombre",
      reviewBody: "Excelente servicio...",
      ratingValue: 5,
      datePublished: "2026-10-01"
    }
  ]}
  itemReviewed={{
    name: "Physical Care Fisioterapia",
    type: "MedicalClinic",
    url: "https://..."
  }}
  aggregateRating={{
    ratingValue: 4.9,
    reviewCount: 450
  }}
/>
```

---

### 1.3 VideoSchema.tsx

**Propósito:** Generar datos estructurados para contenido de video.

**Características:**
- Nombre, descripción, thumbnail
- Fecha de upload y duración (ISO 8601)
- Content URL y embed URL
- Publisher y autor
- Interaction statistics (views, likes, comments)
- Keywords para búsqueda
- Transcript para accesibilidad
- **Key moments** (hasPart/Clip) para navegación
- Family friendly flag

**Beneficios SEO:**
- Google Video Search visibility
- Video rich results con key moments
- Google Discover video cards
- YouTube suggestions (cuando embebido)
- Citabilidad por AI answer engines

**Uso:**
```tsx
import { VideoSchema } from '@/components/seo';

<VideoSchema
  name="Título del video"
  description="Descripción..."
  thumbnailUrl="https://..."
  uploadDate="2026-12-10"
  duration="PT5M30S"
  embedUrl="https://youtube.com/embed/..."
  hasPart={[
    { name: "Introducción", startOffset: 0 },
    { name: "Demostración", startOffset: 60 }
  ]}
/>
```

---

### 1.4 EventSchema.tsx

**Propósito:** Generar datos estructurados para eventos, congresos y presentaciones.

**Características:**
- Nombre, descripción, fechas (inicio/fin)
- Ubicación con dirección completa
- Organizador con URL
- Performer/Speaker con credenciales
- Tipo de evento (BusinessEvent, EducationEvent, MedicalEvent)
- Modo de asistencia (offline, online, mixed)
- Estado del evento (scheduled, postponed, cancelled)
- Ofertas/tickets (precio, disponibilidad)
- Imágenes y keywords

**Beneficios E-E-A-T:**
- Google Event rich results
- Autoridad del profesional como speaker
- Credibilidad a través de participación en congresos
- Networking y reconocimiento internacional

**Uso:**
```tsx
import { EventSchema } from '@/components/seo';

<EventSchema
  name="Congreso Internacional ISMST"
  description="Presentación sobre..."
  startDate="2026-09-14"
  location={{
    name: "Centro de Convenciones",
    address: "Barranquilla",
    country: "CO"
  }}
  performer={{
    name: "MSc. Enmanuel Li Torres",
    jobTitle: "Director Clínico"
  }}
  eventType="EducationEvent"
/>
```

---

### 1.5 SpeakableSchema.tsx

**Propósito:** Optimizar páginas para voice search y asistentes de voz.

**Características:**
- URL y nombre de la página
- CSS selectors para contenido speakable
- XPath selectors (alternativa)
- Tipo de contenido (WebPage, Article, FAQPage, MedicalWebPage)
- Fechas de publicación/modificación
- Publisher information
- Idioma y accesibilidad

**Beneficios AEO:**
- Google Assistant puede leer contenido específico
- Siri y Alexa identifican secciones relevantes
- AI assistants citan contenido con mayor precisión
- Mejor visibilidad en voice search results

**Best Practices:**
- Seleccionar contenido conciso (2-3 oraciones por sección)
- Incluir headlines (h1, h2) y párrafos de resumen
- Evitar seleccionar artículos completos
- Enfocar en información de valor inmediato

**Uso:**
```tsx
import { SpeakableSchema } from '@/components/seo';

<SpeakableSchema
  url="https://..."
  name="Título de la página"
  description="Descripción..."
  cssSelector={['h1', 'h2', '.summary', '.intro']}
  contentType="MedicalWebPage"
/>
```

---

## 2. Mejoras en Blog Article Existente

### Archivo: `/src/app/blog/mas-alla-del-dolor-fisioterapia-costa-rica/layout.tsx`

#### 2.1 Metadata Expandida

**Keywords añadidos (+16 nuevos):**
- Español secundario (AEO): mecanotransducción, EMTT terapia, ondas focales/radiales
- Inglés internacional: advanced physical therapy, shockwave therapy, rotator cuff treatment

**OpenGraph mejorado:**
- modifiedTime añadido
- Section: "Investigación y Fisioterapia"
- Tags con primeros 10 keywords
- Múltiples imágenes (hero + gallery)
- Alt text descriptivo optimizado

**Twitter Card mejorado:**
- Creator: @physicalcarecr
- Descripción más específica

#### 2.2 FAQSchema Implementado

**6 preguntas AEO-optimizadas:**
1. ¿Qué es la fisioterapia avanzada?
2. ¿Qué es Magnetolith y cómo funciona?
3. ¿Para qué sirven las ondas de choque en fisioterapia?
4. ¿La fisioterapia puede ayudar con una lesión del manguito rotador?
5. ¿Cuántas sesiones de fisioterapia necesito para el dolor de hombro?
6. ¿Dónde encontrar fisioterapia con ondas de choque y EMTT en Costa Rica?

**Beneficio:** Featured snippets, voice search answers, AI citability

#### 2.3 EventSchema para Congreso

**Evento documentado:**
- Congreso Internacional ISMST-OCC 2026
- Barranquilla, Colombia
- 14-15 septiembre 2026
- Speaker: MSc. Enmanuel Li Torres
- Organizador: ISMST

**Beneficio:** E-E-A-T credibility, event rich results, authority signals

#### 2.4 ArticleSchema Mejorado

**Mejoras implementadas:**
- Speakable specification con CSS selectors
- WordCount: 3500
- Múltiples imágenes (3)
- Citation array con artículos científicos referenciados
- About array con MedicalTherapy y MedicalCondition
- isAccessibleForFree: true

**Citations añadidas:**
1. Mancini et al. (2025) - EMTT y células tendinosas
2. Gerdesmeyer et al. (2023) - EMTT en manguito rotador

---

## 3. Index.ts Actualizado

### Nuevos exports añadidos:

```typescript
// Article schema for blog posts and news content
export { default as ArticleSchema } from './ArticleSchema';
export type { ArticleSchemaProps } from './ArticleSchema';

// Review schema for testimonials and ratings
export { default as ReviewSchema } from './ReviewSchema';
export type { ReviewItem } from './ReviewSchema';

// Video schema for video content
export { default as VideoSchema } from './VideoSchema';
export type { VideoSchemaProps } from './VideoSchema';

// Event schema for conferences, workshops, presentations
export { default as EventSchema } from './EventSchema';
export type { EventSchemaProps } from './EventSchema';

// Speakable schema for voice search optimization (AEO)
export { default as SpeakableSchema } from './SpeakableSchema';
export type { SpeakableSchemaProps } from './SpeakableSchema';
```

**Total de componentes SEO disponibles:** 12
- BreadcrumbSchema
- FAQSchema
- HowToSchema
- LocalBusinessSchema
- WebsiteSchema
- PersonSchema
- ServiceSchema
- MedicalConditionSchema
- ArticleSchema (nuevo)
- ReviewSchema (nuevo)
- VideoSchema (nuevo)
- EventSchema (nuevo)
- SpeakableSchema (nuevo)

---

## 4. Impacto Esperado

### SEO Tradicional
- Rich snippets para artículos de blog
- Video rich results con key moments
- Event listings en Google Search
- Review stars en SERPs locales

### GEO (Local SEO)
- Mejor posicionamiento en búsquedas locales
- Reviews estructuradas para Google Maps
- Knowledge Panel enriquecido
- NAP consistency mejorada

### AEO (Answer Engine Optimization)
- Voice search answers optimizadas
- Featured snippets para FAQs
- Citabilidad por ChatGPT, Perplexity, Gemini
- Google Assistant puede leer contenido speakable
- Siri/Alexa integration ready

### E-E-A-T (Experience, Expertise, Authority, Trust)
- Credenciales del profesional documentadas
- Participación en congresos internacionales verificable
- Citations a literatura científica
- Reviews individuales con fechas y autores
- Authority signals a través de EventSchema

---

## 5. Archivos Creados

```
src/components/seo/ArticleSchema.tsx
src/components/seo/ReviewSchema.tsx
src/components/seo/VideoSchema.tsx
src/components/seo/EventSchema.tsx
src/components/seo/SpeakableSchema.tsx
docs/2026-12-10-mejoras-seo-profundas.md
```

## 6. Archivos Modificados

```
src/components/seo/index.ts
src/app/blog/mas-alla-del-dolor-fisioterapia-costa-rica/layout.tsx
```

---

## 7. Próximos Pasos Recomendados

### Fase 1 (Inmediato)
1. Validar schemas con Google Rich Results Test
2. Enviar sitemap actualizado a Search Console
3. Monitorear indexación de nuevos schemas

### Fase 2 (Corto plazo)
1. Agregar VideoSchema a páginas de tecnología (Magnetolith, EMTT)
2. Implementar ReviewSchema individual para cada testimonio
3. Crear más artículos de blog con ArticleSchema
4. Agregar SpeakableSchema a páginas principales

### Fase 3 (Mediano plazo)
1. Crear landing pages para otros países (Argentina, Colombia)
2. Implementar hreflang para SEO pluriregional
3. Expandir blog con 10+ artículos sobre condiciones médicas
4. A/B testing de títulos y descripciones

### Fase 4 (Continuo)
1. Monitorear GSC para oportunidades de keywords
2. Actualizar schemas con nuevos reviews
3. Documentar nuevos eventos/congresos
4. Tracking de búsquedas por voz

---

## 8. Validación de Schemas

### Herramientas recomendadas:

1. **Google Rich Results Test:**
   https://search.google.com/test/rich-results

2. **Schema.org Validator:**
   https://validator.schema.org/

3. **Google Search Console:**
   - Enhancements > FAQ
   - Enhancements > Article
   - Enhancements > Video

4. **Inspección manual:**
   - DevTools > Elements > buscar `<script type="application/ld+json">`

---

## 9. Métricas de Éxito

| Métrica | Actual | Objetivo (3 meses) |
|---------|--------|-------------------|
| Rich results en SERPs | Básicos | Artículos, FAQs, Reviews |
| Voice search visibility | Limitada | Speakable optimizado |
| AI citations | Ninguna | Citado por ChatGPT/Perplexity |
| Event rich results | Ninguno | Congresos indexados |
| Video rich results | Ninguno | Key moments activos |

---

*Documento creado el 10 de diciembre de 2026*
*Autor: Claude Code Assistant*
